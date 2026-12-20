// Loaded only by the extension service worker. Never return credentials, raw
// headers or message bodies to a page, and never write mail to persistent storage.
globalThis.PayMail = (() => {
  "use strict";
  const scope = "https://www.googleapis.com/auth/gmail.metadata";
  const base = "https://gmail.googleapis.com/gmail/v1/users/me/";
  const manifest = chrome.runtime.getManifest();
  const configured = Boolean(chrome.identity && manifest.oauth2?.scopes?.includes(scope)
    && /^[\w-]+\.apps\.googleusercontent\.com$/.test(manifest.oauth2.client_id));
  const limit = 8;
  const empty = (connected = false) => ({configured, connected, updatedAt: 0, items: [], more: false});
  const text = (value, max) => String(value ?? "")
    .replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ").trim().slice(0, max);
  const validId = value => typeof value === "string" && /^[a-f0-9]{1,64}$/i.test(value);
  const failure = code => Object.assign(new Error("Gmail"), {code});
  const errorText = code => {
    if (code === "config") return "Cần bản tiện ích có OAuth để xem trước thư. Bạn vẫn có thể mở Gmail.";
    if (code === "disabled") return "Hãy kết nối Gmail trước.";
    if (code === "auth" || code === 401) return "Chưa cấp quyền hoặc phiên đã hết hạn. Hãy kết nối lại Gmail.";
    if (code === 403) return "Kiểm tra quyền đọc tiêu đề, người dùng thử và Gmail API trong Google Cloud.";
    if (code === 429) return "Gmail đang giới hạn yêu cầu. Hãy thử lại sau.";
    return "Chưa cập nhật được thư. Hãy kiểm tra mạng hoặc mở Gmail.";
  };

  async function refreshInbox(interactive, signal, retry = true) {
    let auth;
    try {
      auth = await chrome.identity.getAuthToken({interactive, scopes: [scope]});
    } catch { throw failure("auth"); }
    const token = auth?.token;
    if (!token || (auth.grantedScopes && !auth.grantedScopes.includes(scope))) throw failure("auth");
    signal.throwIfAborted();
    async function get(path, params) {
      const url = new URL(base + path);
      url.search = new URLSearchParams(params);
      signal.throwIfAborted();
      const response = await fetch(url, {
        method: "GET", headers: {Authorization: "Bearer " + token}, credentials: "omit",
        referrerPolicy: "no-referrer", redirect: "error", cache: "no-store", signal
      });
      if (!response.ok) throw failure(response.status);
      return response.json();
    }
    try {
      // gmail.metadata cannot use q. Both labels must be on the same message.
      const list = await get("messages", [
        ["labelIds", "INBOX"], ["labelIds", "UNREAD"], ["maxResults", String(limit)],
        ["fields", "messages(id,threadId),nextPageToken"]
      ]);
      const refs = (list.messages || []).slice(0, limit).filter(m => validId(m?.id));
      if (!refs.length) return {items: [], more: false};
      // Resolve the authorized mailbox, not the user's arbitrary default /u/0.
      const profile = await get("profile", {fields: "emailAddress"});
      if (!/^[^\s@]+@[^\s@]+$/.test(profile.emailAddress)) throw failure("profile");
      const account = encodeURIComponent(profile.emailAddress);
      const items = await Promise.all(refs.map(async ref => {
        const msg = await get("messages/" + ref.id, [
          ["format", "metadata"], ["metadataHeaders", "Subject"], ["metadataHeaders", "From"],
          ["fields", "id,threadId,internalDate,labelIds,payload(headers(name,value))"]
        ]).catch(err => {
          if (err.code === 404) return null; // Removed since the list request.
          throw err;
        });
        if (!msg || !msg.labelIds?.includes("INBOX") || !msg.labelIds.includes("UNREAD")) return null;
        const header = name => msg.payload?.headers?.find(h => h.name?.toLowerCase() === name)?.value;
        const thread = [msg.threadId, ref.threadId, ref.id].find(validId);
        const date = Number(msg.internalDate);
        return {
          id: ref.id, subject: text(header("subject"), 160) || "(Không có tiêu đề)",
          from: text(header("from"), 120) || "(Không có người gửi)",
          date: Number.isFinite(new Date(date).getTime()) ? date : 0,
          url: `https://mail.google.com/mail/u/?authuser=${account}#all/${thread}`
        };
      }));
      return {items: items.filter(Boolean).sort((a, b) => b.date - a.date), more: !!list.nextPageToken};
    } catch (err) {
      if (err.code !== 401 || !retry || signal.aborted) throw err;
      await chrome.identity.removeCachedAuthToken({token});
      return refreshInbox(false, signal, false);
    }
  }

  const {local, session} = chrome.storage;
  let current, generation = 0;
  async function read() {
    if (!configured) return empty();
    const {payMail} = await session.get("payMail");
    if (payMail) return payMail;
    return empty((await local.get("payMailEnabled")).payMailEnabled === true);
  }
  async function disconnect() {
    generation++;
    current?.controller.abort();
    current = undefined;
    const clear = Promise.all([local.remove("payMailEnabled"), session.remove("payMail")]);
    if (configured) await chrome.identity.clearAllCachedAuthTokens().catch(() => {});
    await clear;
    return empty();
  }
  async function update(interactive, force, controller, epoch) {
    if (!configured) return {...empty(), error: errorText("config")};
    const old = await read();
    if (epoch !== generation) return empty();
    if (!interactive && !old.connected) return force ? {...old, error: errorText("disabled")} : old;
    if (!force && !interactive) {
      const time = old.attemptedAt || old.updatedAt;
      const age = Date.now() - time;
      const today = new Date(time).toDateString() === new Date().toDateString();
      if (age >= 0 && today && (!old.error || age < 60 * 60 * 1000)) return old;
    }
    let next;
    // A consent screen can take longer than a network request. Apply the
    // timeout only to silent reads. Each fetch is bounded by Chrome as well.
    const timer = interactive ? null : setTimeout(() => controller.abort(), 18000);
    try {
      const inbox = await refreshInbox(interactive, controller.signal);
      next = {...empty(true), ...inbox, updatedAt: Date.now()};
    } catch (err) {
      const denied = ["auth", 401, 403].includes(err.code);
      next = {...empty(old.connected && !denied), error: errorText(err.code), attemptedAt: Date.now()};
    } finally { clearTimeout(timer); }
    if (epoch !== generation) return empty();
    if (next.connected) await local.set({payMailEnabled: true});
    else await local.remove("payMailEnabled");
    if (epoch !== generation) return empty();
    await session.set({payMail: next});
    return next;
  }
  function refresh({interactive = false, force = false} = {}) {
    if (current) {
      if (!interactive || current.interactive) return current.promise;
      // A click to sign in must not get swallowed by a pending silent check.
      current.controller.abort();
      generation++;
    }
    const task = current = {controller: new AbortController(), interactive};
    task.promise = update(interactive, force, task.controller, generation)
      .finally(() => { if (current === task) current = undefined; });
    return task.promise;
  }
  return {read, refresh, disconnect};
})();
