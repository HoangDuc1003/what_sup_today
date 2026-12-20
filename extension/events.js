/* Public sources only. Loaded by the worker and the new tab. */
globalThis.PayEvents = (() => {
  "use strict";
  const DAY = 86400000;
  const asc = "https://www.asc-events.net/StudentChallenge/ASC27/Register.php";
  const sc = "https://sc27.supercomputing.org/students/student-cluster-competition/";
  const feeds = {
    Devpost: "https://devpost.com/api/hackathons?status%5B%5D=open&status%5B%5D=upcoming&challenge_type%5B%5D=online&order_by=deadline&per_page=40",
    Codeforces: "https://codeforces.com/api/contest.list?gym=false&lang=en",
    CNCF: "https://www.cncf.io/events/"
  };
  function safeURL(raw) {
    if (typeof raw !== "string" || raw.length > 1024) return "";
    if (raw === asc || raw === sc) return raw;
    try {
      const u = new URL(raw);
      if (u.protocol !== "https:" || u.port || u.username || u.password) return "";
      if (u.hostname === "codeforces.com" && /^\/contest\/\d+\/?$/.test(u.pathname)
        || /^[a-z0-9-]+\.devpost\.com$/.test(u.hostname) && u.pathname === "/"
        || ["events.linuxfoundation.org","community.cncf.io","community2.cncf.io","www.cncf.io"].includes(u.hostname)
          && /^\/[a-z0-9_/-]+$/i.test(u.pathname)) return u.origin + u.pathname;
    } catch {}
    return "";
  }

  // Source calendar dates have no time zone. Midnight UTC encodes a calendar day only.
  function calendar(label) {
    const months = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
    const m = /^([a-z]+) (\d\d?)(?:, (\d{4}))?(?:\s*[-–]\s*(?:([a-z]+) )?(\d\d?))?, (\d{4})$/i.exec(String(label).trim());
    if (!m) return null;
    const date = (year, month, day) => {
      const k = months.indexOf(month.slice(0,3).toLowerCase());
      if (k < 0 || +day < 1) return NaN;
      const value = Date.UTC(+year,k,+day);
      return new Date(value).getUTCMonth() === k ? value : NaN;
    };
    const start = date(m[3] || m[6],m[1],m[2]);
    const end = date(m[6],m[4] || m[1],m[5] || m[2]);
    return end >= start ? {start,end,dateOnly:true} : null;
  }
  function unpack(source, text) {
    if (source === "CNCF") {
      // Read one JSON literal. Do not execute markup or scripts from the site.
      const json = text.match(/\blet events\s*=\s*'(\[[^\r\n]*?\])'\s*;?\s*[\r\n]/);
      if (!json) throw Error("CNCF");
      return JSON.parse(json[1]).map(e => ({
        id:"cncf-"+e.id,title:e.name,category:"Systems",url:e.url,...calendar(e.date)
      }));
    }
    const data = JSON.parse(text);
    if (source === "Codeforces") {
      if (data.status !== "OK") throw Error("Codeforces");
      return data.result.filter(e => ["BEFORE","CODING"].includes(e.phase) && Number.isSafeInteger(e.id)).map(e => ({
        id:"cf-"+e.id,title:e.name,category:"Thuật toán",url:"https://codeforces.com/contest/"+e.id,
        start:e.startTimeSeconds*1000,end:e.startTimeSeconds*1000+e.durationSeconds*1000,dateOnly:false
      }));
    }
    return data.hackathons.flatMap(e => {
      if (e.invite_only || !["open","upcoming"].includes(e.open_state)) return [];
      const tags = (e.themes || []).map(t => t.name);
      const ai = tags.includes("Machine Learning/AI") || /\b(AI|ML|LLM|PyTorch|inference)\b/i.test(e.title);
      const systems = tags.some(t => ["DevOps","Databases"].includes(t)) || /\b(cloud|infrastructure|HPC|CUDA|GPU|systems|FinTech|distributed|Kubernetes)\b/i.test(e.title);
      if (!ai && !systems) return [];
      return [{id:"devpost-"+e.id,title:e.title,url:e.url,category:systems?"Systems":"AI",...calendar(e.submission_period_dates)}];
    });
  }
  function valid(e) {
    return typeof e?.title === "string" && e.title.trim() && typeof e.id === "string"
      && Number.isSafeInteger(e.start) && Number.isSafeInteger(e.end) && e.start > 0 && e.end >= e.start
      && e.end < 8640000000000000 && !!safeURL(e.url);
  }
  const stillListed = (e, now) => e.end + (e.dateOnly ? DAY : 0) > now;
  async function read(source) {
    const res = await fetch(feeds[source], {credentials:"omit",redirect:"error",cache:"no-store",
      referrerPolicy:"no-referrer",signal:AbortSignal.timeout(10000)});
    if (!res.ok) throw Error(source);
    const text = await res.text();
    if (text.length > 3000000) throw Error(source);
    const rows = unpack(source,text);
    const good = rows.filter(valid);
    if (rows.length && !good.length) throw Error(source);
    return good.map(e => ({...e,source,url:safeURL(e.url),title:e.title.replace(/\s+/g," ").trim().slice(0,160)}));
  }
  // Editorial entries link to the organizers and expire without additional host permissions.
  const markers = [
    ["asc27","ASC27 · Hạn đăng ký đội HPC",asc,"2027-01-10T16:00:00Z"],
    ["sc27-open","SC27 · Mở đăng ký Student Cluster Competition",sc,"2027-03-01"],
    ["sc27-close","SC27 · Hạn đăng ký Student Cluster Competition",sc,"2027-05-14"]
  ].map(([id,title,url,date]) => ({id,title,url,start:Date.parse(date),end:Date.parse(date),
    category:"Systems",dateOnly:date.length===10,source:url===asc?"ASC":"SC27",curated:true}));
  async function refresh(previous) {
    const sources = Object.keys(feeds);
    const responses = await Promise.allSettled(sources.map(read));
    const checkedAt = Date.now(), errors = [];
    const rows = [...markers];
    const old = Array.isArray(previous?.items) ? previous.items : [];
    for (const [i,source] of sources.entries()) {
      const response = responses[i];
      if (response.status === "fulfilled") rows.push(...response.value);
      else {
        errors.push(source);
        for (const e of old) if (valid(e) && e.source === source) rows.push({...e,url:safeURL(e.url),cached:true});
      }
    }
    const when = e => e.source === "Devpost" ? e.end : e.start;
    const unique = [...new Map(rows.filter(e => stillListed(e,checkedAt)).map(e => [e.id,e])).values()];
    const groups = ["AI","Systems","Thuật toán"].map(c => unique.filter(e => e.category === c)
      .sort((a,b) => when(a)-when(b)).slice(0,12));
    const items = [];
    for (let i=0;i<12;i++) items.push(...groups.map(g=>g[i]).filter(Boolean).sort((a,b)=>when(a)-when(b)));
    const updatedAt = errors.length === sources.length ? previous?.updatedAt || 0 : checkedAt;
    return {items,errors,checkedAt,updatedAt};
  }
  return Object.freeze({refresh,safeURL});
})();
