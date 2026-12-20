"use strict";
importScripts("mail.js", "events.js");

const HOUR = 60 * 60 * 1000;
const tick = "payai:hourly";
const feedDefault = {items: [], updatedAt: 0, errors: []};
const local = chrome.storage.local;
const readFeed = async () => (await local.get("payEvents")).payEvents || feedDefault;

let pendingFeed;
function updateFeed(force = false) {
  if (pendingFeed) return pendingFeed;
  pendingFeed = (async () => {
    const previous = await readFeed();
    const age = Date.now() - (previous.attemptedAt || previous.updatedAt);
    if (!force && age >= 0 && age < HOUR) return previous;
    const attemptedAt = Date.now();
    let next;
    try {
      const result = await PayEvents.refresh(previous);
      if (!Array.isArray(result?.items)) throw new Error("events");
      next = {...result, attemptedAt};
    } catch {
      next = {...previous, attemptedAt, errors: ["các nguồn lịch thi"]};
    }
    await local.set({payEvents: next});
    return next;
  })().finally(() => { pendingFeed = undefined; });
  return pendingFeed;
}

function checkDue(scheduled = false) {
  // Opening a new tab never waits on the network. Both caches notify open
  // extension pages via chrome.storage.onChanged as their requests finish.
  return Promise.allSettled([updateFeed(scheduled === true), PayMail.refresh()]);
}
async function ensureAlarm() {
  const alarm = await chrome.alarms.get(tick);
  if (!alarm || alarm.periodInMinutes !== 60) {
    await chrome.alarms.create(tick, {delayInMinutes: 60, periodInMinutes: 60});
  }
}
chrome.runtime.onInstalled.addListener(checkDue);
chrome.runtime.onStartup.addListener(checkDue);
chrome.alarms.onAlarm.addListener(alarm => {
  if (alarm.name === tick) return checkDue(true);
});
chrome.identity?.onSignInChanged?.addListener((_account, signedIn) => {
  if (!signedIn) return PayMail.disconnect();
});

const commands = new Map([
  ["payai:status", async () => { void checkDue(); }],
  ["payai:mail:connect", () => PayMail.refresh({interactive: true, force: true})],
  ["payai:mail:refresh", () => PayMail.refresh({force: true})],
  ["payai:mail:disconnect", () => PayMail.disconnect()],
  ["payai:events:refresh", () => updateFeed(true)]
]);
chrome.runtime.onMessage.addListener((message, sender, respond) => {
  const run = commands.get(message?.type);
  if (!run || sender.id !== chrome.runtime.id ||
      !(sender.url?.startsWith(chrome.runtime.getURL("")) || sender.url === "chrome://newtab/")) return false;
  (async () => {
    const result = await run();
    const mailAction = message.type.startsWith("payai:mail:");
    const mail = mailAction ? result : await PayMail.read();
    const events = message.type === "payai:events:refresh" ? result : await readFeed();
    const error = mailAction ? mail.error : undefined;
    respond({ok: !error, mail, events, error});
  })().catch(() => respond({ok: false, error: "Không cập nhật được dữ liệu cục bộ. Hãy mở lại tab."}));
  return true;
});

// Recheck on every service worker start, including Chrome versions where
// scheduled alarms can be lost between sessions.
void ensureAlarm().catch(() => {});
