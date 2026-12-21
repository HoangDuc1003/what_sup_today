// Test logic của tests/fixtures/classic.html bằng Node (không cần cài gói): node --test
// Script trong tests/fixtures/classic.html được chạy trong vm với Date cố định, không có DOM.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const HTML = fs.readFileSync(new URL("../tests/fixtures/classic.html", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const SRC = HTML.match(/<script>\n([\s\S]*?)<\/script>\n<\/body>/)[1];
const FIXTURE = JSON.parse(fs.readFileSync(new URL("./fixtures/tien-do-2026-10-05.json", import.meta.url), "utf8"));
const SNAPSHOT = JSON.parse(fs.readFileSync(new URL("./fixtures/tien-do-v2-2026-10-14.json", import.meta.url), "utf8"));
const J = x => JSON.parse(JSON.stringify(x));
const SKILL_SRC = fs.readFileSync(new URL("../skill-data.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const INDEX_HTML = fs.readFileSync(new URL("../tests/fixtures/classic.html", import.meta.url), "utf8").replace(/\r\n/g, "\n");



const HR_SRC=["hr-papers.js","hr-evidence.js","hr-validation.js","hr-sprint.js","hr-lessons.js","hr-roadmap.js","hr-roadmap-ui.js","hr-recall.js","hr-reading.js","hr-practice.js","hr-training.js","hr-ui.js","device-sync.js"].map(f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8")).join("\n");
const API = `
;render=function(){buildRoll();};
globalThis.__app={
  get SEQ(){return SEQ}, get SLOTS(){return SLOTS}, get SLOTMAP(){return SLOTMAP}, get CUTSET(){return CUTSET},
  get ROLL(){return ROLL}, get ROLL_LEFT(){return ROLL_LEFT}, get END_T(){return END_T},
  get data(){return data}, set data(v){data=v}, get IDX(){return IDX}, get TASKS(){return TASKS},
  buildSeq,buildSlots,buildPlan,buildRoll,buildDay,dayStats,streak,heatCols,migrateV1toV2,v1SlotIndexMap,mergeData,normalize,emptyData,importPayload,
  cutLowPriority,restoreCut,setOff,lagCounts,beFinishDate,aheadTasks,rolledNext,reviewHTML,tutorPrompt,beTotals,scoreCard,seedCards,dueCards,mvdStatus,weekPack,weekStats,catOf,slotIdx,retroHTML,splitTaskTime,SUPERSEDED,dropped,RETIRED,QUEUE_END,OJT_START,OJT_END,inOjt,HORIZON,RV_GAPS,FOCUS_START,inFocus,
  loadData,readStore,restoreSnapshot,mergeDeviceProgress,DeviceSync,HrReading,HrPractice,progressSummary,PROGRESS_SNAPSHOT,KEY1,KEY2,recordActivity,migrateLegacySkillProgress,applyTaskEvents,
  beCap,lcCap,codCap,itemFor,planetTasks,planetProgress,planetBranches,plannedDates,xpInfo,planetOf,NODES,NODE_TASKS,
  DSA2,DSA_Q,COD_ORDER,COD,LC,WEEKS,BUF,PHASE2,FLEX_WEEKS,REBASE,REBASE_ISO,BUFEND,EXT1,isoOf,fromIso,weekOf,dow,DAY
};`;

// Nạp app với "hôm nay" là todayIso (12:00 giờ VN), dữ liệu là file tiến độ v1 đã chuyển sang v2
function load(todayIso, withFixture = true, initialStores = {}) {
  const [y, m, d] = todayIso.split("-").map(Number);
  const fixed = Date.UTC(y, m - 1, d, 5, 0, 0);
  const stores = new Map(Object.entries(initialStores).map(([k,v]) => [k, JSON.stringify(v)]));
  const ctx = vm.createContext({ console, localStorage: {
    getItem: k => stores.get(k) ?? null,
    setItem: (k,v) => stores.set(k,String(v)),
    removeItem: k => stores.delete(k)
  }});
  vm.runInContext(`(()=>{const R=Date;const F=${fixed};class D extends R{constructor(...a){if(a.length)super(...a);else super(F);}static now(){return F;}}globalThis.Date=D;})();`, ctx);
  vm.runInContext(SKILL_SRC, ctx);
  vm.runInContext(HR_SRC, ctx);
  vm.runInContext(SRC + API, ctx);
  const app = ctx.__app;
  app.buildSeq();
  app.buildSlots();
  if (withFixture) app.data = app.mergeData(app.emptyData(), app.migrateV1toV2(J(FIXTURE.done)));
  app.buildPlan();
  app.buildRoll();
  return app;
}
const ids = (app, iso) => J(app.ROLL.be[iso] || []).map(i => app.SEQ[i].task.id);
const lcRoll = (app, iso) => J(app.ROLL.lc[iso] || []).map(i => app.LC[i][0]);
const lcBase = (app, iso) => J(app.DSA2[iso] || []).map(i => app.LC[i][0]);
const beIds = day => day.blocks.flatMap(b => b.items).filter(it => it.kind === "be").map(it => it.id);
// Tích 1 task vào ngày iso (như khi bấm checkbox hôm đó)
const tick = (app, id, iso) => { app.data.done[id] = 1; app.data.at[id] = iso; app.buildRoll(); };

test("Skill Graph maps every executable roadmap task to a node without changing task IDs", () => {
  const roadmapIds = new Set([...INDEX_HTML.matchAll(/K\("([^"]+)"/g)].map(match => match[1]));
  const taskMapSource = SKILL_SRC.match(/const NODE_TASKS=\{([\s\S]*?)\n\};/);
  assert.ok(taskMapSource, "NODE_TASKS exists");
  const mappedIds = new Set([...taskMapSource[1].matchAll(/"((?:w\d\d-|b-|p2-)[^"]+)"/g)].map(match => match[1]));
  const ignoredRestPlaceholders = new Set(["w14-", "w15-"]);
  const missing = [...roadmapIds].filter(id => !mappedIds.has(id) && !ignoredRestPlaceholders.has(id));
  assert.deepEqual(missing, [], "mọi task roadmap cần học phải có liên kết tới Skill Node");
  const unknown = [...mappedIds].filter(id => !roadmapIds.has(id));
  assert.deepEqual(unknown, [], "graph không tự tạo task ID backend mới");
  const priorities = new Map([...INDEX_HTML.matchAll(/K\("([^"]+)",\s*(\d+),/g)].map(match => [match[1], Number(match[2])]));
  const assigned = new Map();
  for (const match of taskMapSource[1].matchAll(/([a-zA-Z0-9_]+):\{required:\[([^\]]*)\],optional:\[([^\]]*)\]\}/g)) {
    for (const id of match[2].matchAll(/"([^"]+)"/g)) assigned.set(id[1], "required");
    for (const id of match[3].matchAll(/"([^"]+)"/g)) assigned.set(id[1], "optional");
  }
  const priorityMismatches = [...priorities].filter(([id, priority]) => assigned.get(id) !== (priority >= 4 ? "optional" : "required"));
  assert.deepEqual(priorityMismatches, [], "P1–P3 phải required, P4–P5 phải optional");
  assert.match(SKILL_SRC, /id:"m9"/);
  assert.match(SKILL_SRC, /id:"career"/);
});

test("bản 14/10: nạp đầy đủ khi chưa có bộ nhớ, giữ ngày làm và thẻ ôn", async () => {
  const app = load("2026-10-14", false);
  assert.deepEqual(J(app.PROGRESS_SNAPSHOT), SNAPSHOT);
  await app.loadData();
  const expected = { ...J(app.normalize(SNAPSHOT.data)), snapshotImportedAt: SNAPSHOT.exportedAt };
  assert.deepEqual(J(app.data), expected);
  assert.deepEqual(J(await app.readStore(app.KEY2)), expected);
  app.buildPlan(); app.buildRoll();
  const {next, ...counts} = J(app.progressSummary(app.fromIso("2026-10-14")));
  assert.deepEqual(counts, {backend:19, leetcode:29, codility:2, overdue:6});
  assert.equal(next.id, "w02-map-comparison");
  assert.deepEqual(ids(app, "2026-10-14"), ["w02-map-comparison"]);
  assert.deepEqual(lcRoll(app, "2026-10-14"), [153]);
  assert.equal(app.dueCards(app.fromIso("2026-10-14")).length, 6);
  const scheduled = futureIds(app, "2026-10-14");
  assert.ok(!scheduled.some(id => app.data.done[id]), "task đã làm không xếp lại");
});

test("bỏ tích sau khi nạp bản 14/10 rồi tải lại: không tự tích lại", async () => {
  const app = load("2026-10-14", false);
  await app.loadData();
  const changed = J(app.data);
  delete changed.done["lc-76"];
  changed.notes["2026-10-14"] = "Ghi chú mới";
  changed.reviews["w01-effective-java-ch3#2"].doneAt = "2026-10-14";
  const fresh = load("2026-10-15", false, {[app.KEY2]: changed});
  await fresh.loadData();
  assert.deepEqual(J(fresh.data), J(fresh.normalize(changed)));
  fresh.buildPlan(); fresh.buildRoll();
  assert.equal(fresh.progressSummary(fresh.fromIso("2026-10-15")).leetcode, 28);
});

test("bộ nhớ v1 hiện có được migrate, không tự gộp bản 14/10", async () => {
  const app = load("2026-10-14", false, {"hoang-backend-tracker-v1":FIXTURE.done});
  const expected = J(app.mergeData(app.emptyData(), app.migrateV1toV2(J(FIXTURE.done))));
  await app.loadData();
  assert.deepEqual(J(app.data), expected);
  assert.equal(app.data.snapshotImportedAt, null);
  assert.deepEqual(J(await app.readStore(app.KEY1)), FIXTURE.done);
});

test("gộp bản 14/10 chủ động: giữ dữ liệu mới và gộp lại không nhân đôi", async () => {
  const app = load("2026-10-14", false);
  tick(app, "w04-lambda", "2026-10-14");
  app.data.notes["2026-10-14"] = "Đã giải thích invokedynamic";
  app.data.proof["w01-oop"] = {url:"https://example.com/new", q:["Câu hỏi mới"]};
  app.data.reviews["w01-effective-java-ch3#2"] = {task:"w01-effective-java-ch3", step:2, due:"2026-10-10", score:3, doneAt:"2026-10-14"};
  await app.restoreSnapshot();
  const once = J(app.data);
  assert.equal(once.done["w04-lambda"], 1);
  assert.equal(once.at["w04-lambda"], "2026-10-14");
  assert.equal(once.notes["2026-10-14"], "Đã giải thích invokedynamic");
  assert.equal(once.proof["w01-oop"].url, "https://example.com/new");
  assert.equal(once.reviews["w01-effective-java-ch3#2"].doneAt, "2026-10-14");
  assert.equal(once.snapshotImportedAt, SNAPSHOT.exportedAt);
  await app.restoreSnapshot();
  assert.deepEqual(J(app.data), once);
});

test("Skill Universe legacy state migrates into canonical KEY2 without deleting its source", async () => {
  const legacy = {
    current: "ledger",
    nodes: {
      java: { status: "done", note: "Java đã học", updatedAt: "2026-11-01T09:00:00.000Z" },
      ledger: { status: "current", note: "Đang làm M1" }
    }
  };
  const app = load("2026-12-05", false, { "hoang-skill-universe-v1": legacy });
  await app.loadData();
  assert.equal(app.data.skillGraph.current, "ledger");
  assert.equal(app.data.skillGraph.nodes.java.status, "done");
  assert.equal(app.data.skillGraph.nodes.java.note, "Java đã học");
  assert.equal(app.data.skillGraph.nodes.ledger.status, "current");
  assert.deepEqual(J(await app.readStore("hoang-skill-universe-v1")), legacy, "legacy key must remain untouched");
  assert.equal(app.data.activity.filter(e => e.type === "migration.skill-graph").length, 1);
  await app.migrateLegacySkillProgress();
  assert.equal(app.data.activity.filter(e => e.type === "migration.skill-graph").length, 1, "migration is one-time");
});

test("unified data model merges graph, planner and activity without duplicate records", () => {
  const app = load("2026-12-05", false);
  const base = app.emptyData();
  const incoming = app.emptyData();
  incoming.skillGraph.current = "ledger";
  incoming.skillGraph.nodes.ledger = { status: "current", note: "M1", updatedAt: "2026-12-01T10:00:00.000Z" };
  incoming.planner.entries = [{ id: "plan-1", taskId: "w07-m1-ledger", date: "2026-12-06", time: "19:00", createdAt: "2026-12-05T10:00:00.000Z" }];
  incoming.activity = [{ id: "evt-1", type: "planner.add", entityType: "schedule-entry", entityId: "plan-1", source: "skill-graph", at: "2026-12-05T10:00:00.000Z", details: { taskId: "w07-m1-ledger" } }];
  const once = app.mergeData(base, incoming);
  const twice = app.mergeData(once, incoming);
  assert.equal(once.skillGraph.nodes.ledger.status, "current");
  assert.equal(once.skillGraph.nodes.ledger.note, "M1");
  assert.deepEqual(J(once.planner.entries), J(twice.planner.entries));
  assert.deepEqual(J(once.activity), J(twice.activity));
  assert.equal(twice.activity.length, 1);
  assert.equal(twice.planner.entries.length, 1);
});

test("latest task lifecycle event allows reopening to win during import/sync merge", () => {
  const app = load("2026-12-05", false);
  const older = app.emptyData(), newer = app.emptyData();
  older.done["w07-m1-ledger"] = 1;
  older.activity = [{ id: "evt-complete", type: "task.completed", entityType: "task", entityId: "w07-m1-ledger", at: "2026-12-04T10:00:00.000Z", source: "schedule", details: {} }];
  newer.done["w07-m1-ledger"] = 1;
  newer.activity = [{ id: "evt-reopen", type: "task.reopened", entityType: "task", entityId: "w07-m1-ledger", at: "2026-12-05T10:00:00.000Z", source: "skill-graph", details: {} }];
  const merged = app.mergeData(older, newer);
  assert.equal(merged.done["w07-m1-ledger"], undefined, "newest reopen event must clear completed state");
  assert.equal(merged.activity.length, 2);
  app.applyTaskEvents(merged);
  assert.equal(merged.done["w07-m1-ledger"], undefined, "event reconciliation must be idempotent");
});

test("idempotency đi trước retry; cắt tuỳ chọn giữ các cổng đúng đắn của MiniPay", () => {
  const app = load("2026-10-14", false);
  assert.ok(app.IDX["w10-m4-idempotency"] < app.IDX["w09-m3-optimistic"]);
  assert.ok(app.IDX["w10-m4-idem-concurrency"] < app.IDX["w09-m3-retry-rules"]);
  const required = ["w07-m1-ledger", "w07-m1-tests", "w08-m2-bola", "w09-m3-10k-test", "w10-m4-webhook", "w11-m5-outbox", "w13-m7-reconciliation"];
  app.data = app.normalize(J(SNAPSHOT.data));
  app.buildPlan(); app.buildRoll();
  const before = J(app.data), finish = app.beFinishDate();
  app.cutLowPriority();
  assert.equal(app.data.cut.length, 3, "12/2026: P4 còn lại là tracing, SLO runbook và PR mã nguồn mở (để sau OJT được), phần khác đã gộp, bỏ hoặc nâng ưu tiên");
  assert.ok(required.every(id => !app.data.cut.includes(id)));
  for (const field of ["done", "at", "proof", "reviews", "notes"]) assert.deepEqual(J(app.data[field]), before[field]);
  assert.equal(app.data.activity.filter(e => e.type === "schedule.optional-cut").length, 1);
  assert.ok(app.beFinishDate() < finish);
  app.restoreCut();
  for (const field of ["done", "at", "proof", "reviews", "notes"]) assert.deepEqual(J(app.data[field]), before[field]);
  assert.deepEqual(J(app.data.cut), before.cut);
  assert.equal(app.data.activity.filter(e => e.type === "schedule.optional-restored").length, 1);
  assert.equal(app.beFinishDate(), finish);
});

test("nội dung: id duy nhất, task v2 có ưu tiên 1–5 và Đạt khi", () => {
  const app = load("2026-10-06", false);
  const all = [];
  Object.values(app.WEEKS).concat([app.BUF]).forEach(w => w.be.forEach(t => all.push(t)));
  app.PHASE2.forEach(g => g.items.forEach(t => all.push(t)));
  const list = all.map(t => t.id);
  assert.equal(new Set(list).size, list.length, "id bị trùng");
  const v2 = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16].flatMap(w => app.WEEKS[w].be).concat(app.BUF.be);
  assert.equal(v2.length, 114, "103 task gốc + w13-ai-usage + 10 task bổ sung 12/2026");
  for (const t of v2) {
    assert.ok(t.pri >= 1 && t.pri <= 5, t.id + " thiếu ưu tiên");
    assert.match(t.dod, /^Đạt khi: /, t.id + " thiếu Đạt khi");
  }
});

test("migration v1 → v2: task backend đã làm đổi đúng sang id", () => {
  const app = load("2026-10-06");
  const be = Object.keys(app.data.done).filter(id => /^w\d\d-|^b-/.test(id)).sort();
  assert.deepEqual(be, [
    "w00-baseline-db", "w00-baseline-java", "w00-hello-boot", "w00-minipay-readme", "w00-setup",
    "w01-effective-java-ch3", "w01-equals-hashcode", "w01-equals-pass-by-value", "w01-immutable-record", "w01-integer-cache",
    "w01-multimodule-junit", "w01-notes", "w01-oop", "w01-readme-qa", "w01-string-pool",
    "w02-collections", "w02-generics", "w02-hashmap-internals", "w02-myhashmap"
  ]);
  // EJ ch.3 được tích cả 20/9 và 24/9 ở v1: giữ ngày sớm nhất
  assert.equal(app.data.at["w01-effective-java-ch3"], "2026-09-20");
  for (const k of ["lc-1", "cod-2", "2026-09-12|en", "2026-09-27|mock", "2026-10-01|sch-15:45"]) assert.ok(app.data.done[k], k);
  // Mỗi task đã làm có bằng chứng "từ v1"; task học Tuần 1–2 (không tính setup Tuần 0) có 1 thẻ ôn, giãn 2 thẻ/ngày từ 6/10
  assert.equal(Object.keys(app.data.proof).length, 19);
  const cards = Object.values(J(app.data.reviews));
  assert.ok(cards.every(c => !c.task.startsWith("w00-")));
  const dues = cards.map(c => c.due).sort();
  assert.equal(dues.length, 14);
  assert.equal(dues[0], "2026-10-06");
  assert.equal(dues[13], "2026-10-12");
});

test("lịch sử trước 6/10 giữ nguyên như v1", () => {
  const app = load("2026-10-06");
  const v1 = J(app.v1SlotIndexMap([]));
  let n = 0;
  for (const sl of J(app.SLOTS)) {
    if (sl.t >= app.REBASE) continue;
    const key = sl.iso + "|" + sl.slot;
    assert.equal(app.SLOTMAP[key], v1[key], key);
    n++;
  }
  assert.ok(n > 30);
  assert.equal(app.SEQ[app.slotIdx("2026-09-26", "be1")].task.id, "w02-hashmap-internals");
});

test("ngày đã qua chỉ hiện việc đã làm hôm đó, việc chưa làm không nằm lại", () => {
  const app = load("2026-10-06");
  assert.deepEqual(J(beIds(app.buildDay(app.fromIso("2026-09-11")))), ["w00-setup", "w00-hello-boot"]);
  assert.deepEqual(J(beIds(app.buildDay(app.fromIso("2026-09-26")))), ["w02-hashmap-internals"]);
  // 30/9 không làm task nào: không còn task chưa làm nằm lại ở ngày đó
  assert.deepEqual(J(beIds(app.buildDay(app.fromIso("2026-09-30")))), []);
  assert.equal(app.buildDay(app.fromIso("2026-09-30")).blocks.find(b => b.rv).note, "Không làm task backend hôm này");
  // Bài DSA làm ở v1 hiện đúng ngày được xếp; bài chưa làm (153, 33…) đã cuộn sang hôm nay
  assert.deepEqual(lcRoll(app, "2026-09-14"), [49, 347]);
  assert.deepEqual(lcRoll(app, "2026-10-01"), []);
  assert.deepEqual(J(app.ROLL.cod["2026-09-17"]), [1]);
  // Ngày đã qua vẫn tính phần thiếu (30/9 có 1 ô backend, 2 bài DSA theo lịch v1)
  const st = J(app.dayStats(app.fromIso("2026-09-30")));
  assert.equal(st.beTot, 1); assert.equal(st.beDone, 0); assert.equal(st.dsTot, 2); assert.equal(st.dsDone, 2);
});

test("migration chạy lại và gộp nhiều lần cho cùng kết quả", () => {
  const app = load("2026-10-06", false);
  const a = J(app.migrateV1toV2(J(FIXTURE.done)));
  assert.deepEqual(a, J(app.migrateV1toV2(J(FIXTURE.done))));
  const m1 = J(app.mergeData(app.emptyData(), a));
  assert.deepEqual(J(app.mergeData(m1, a)), m1);
});

test("import: nhận file v1 lẫn v2, luật gộp, lần dời tay cũ chuyển thành cut", () => {
  const app = load("2026-10-06", false);
  assert.deepEqual(J(app.importPayload(J(FIXTURE))), J(app.migrateV1toV2(J(FIXTURE.done))));
  const v2 = J(app.mergeData(app.emptyData(), app.migrateV1toV2(J(FIXTURE.done))));
  assert.deepEqual(J(app.importPayload({ app: "hoang-backend-tracker", version: 2, data: v2 })), v2);

  const a = app.emptyData(), b = app.emptyData();
  a.done.x = 1; a.notes["2026-10-06"] = "dòng A"; a.reviews["x#0"] = { task: "x", step: 0, due: "2026-10-07" };
  b.notes["2026-10-06"] = "dòng A\ndòng B"; b.done.y = 1; b.off["2026-10-09"] = 1;
  b.reviews["x#0"] = { task: "x", step: 0, due: "2026-10-07", score: 3, doneAt: "2026-10-07" };
  const m = J(app.mergeData(a, b));
  assert.ok(m.done.x && m.done.y, "done = true thắng");
  assert.equal(m.notes["2026-10-06"], "dòng A\ndòng B", "ghi chú nối không trùng");
  assert.equal(m.reviews["x#0"].score, 3, "thẻ ôn lấy bản đã chấm");
  assert.equal(m.off["2026-10-09"], 1, "ngày nghỉ được gộp");
  assert.deepEqual(J(app.mergeData(m, b)), m);
  assert.throws(() => app.importPayload("không phải object"));

  // Bản đã deploy trước đó có nút dời lịch tay: lần dời từ 6/10 bị bỏ (lịch cuộn thay thế), task đã cắt giữ lại
  const n = J(app.normalize({ shifts: [
    { date: "2026-09-30", startId: "w02-treeify", skip: [], cut: [] },
    { date: "2026-10-20", startId: "w04-hashmap-note", skip: ["w04-lambda"], cut: ["w12-lambda"] }
  ] }));
  assert.deepEqual(n.shifts.map(s => s.date), ["2026-09-30"]);
  assert.deepEqual(n.cut, ["w12-lambda"]);
});

// Việc xếp từ hôm nay trở đi (ngày đã qua chỉ là việc đã làm)
const futureIds = (app, from) => Object.entries(J(app.ROLL.be)).filter(([iso]) => iso >= from).flatMap(([, l]) => l).map(i => app.SEQ[i].task.id);

test("lịch cuộn: việc cũ nhất chưa làm lên hôm nay trước, task cũ đã gộp không chen vào", () => {
  const app = load("2026-10-06");
  assert.deepEqual(ids(app, "2026-10-06"), ["w02-map-comparison"], "task cũ nhất chưa làm (Tuần 2) lên hôm nay");
  assert.deepEqual(ids(app, "2026-10-07"), ["w04-hashmap-note"]);
  assert.deepEqual(ids(app, "2026-10-08"), ["w04-stream-lab", "w04-errors-money"], "w04-lambda đã gộp vào stream-lab");
  assert.deepEqual(ids(app, "2026-10-10"), [], "thứ Bảy không nhận việc");
  assert.deepEqual(ids(app, "2026-10-12"), ["w05-deadlock-lab"]);
  assert.deepEqual(ids(app, "2026-10-19"), ["w07-pg-index"]);
  const all = futureIds(app, "2026-10-06");
  assert.equal(all.length, 85);
  assert.equal(new Set(all).size, 85);
  assert.ok(!all.some(id => app.dropped(id)), "task đã gộp hoặc đã bỏ không nằm trong hàng đợi");
  assert.equal(app.ROLL_LEFT.be.length, 0);
  const finishIso = app.isoOf(app.beFinishDate());
  assert.equal(finishIso, "2026-12-05", "với tiến độ này hàng đợi gọn xong trong đầu tháng 12");
  assert.ok(ids(app, finishIso).length > 0, "ngày cuối vẫn có task");
  assert.deepEqual(ids(app, "2026-12-07"), [], "không còn task sau ngày kết thúc");
  // Kế hoạch gốc (để đo độ chậm) vẫn xếp như cũ
  assert.equal(app.SEQ[app.slotIdx("2026-10-06", "be1")].task.id, "w04-hashmap-note");
  assert.deepEqual(J(app.lagCounts()), { be: 0, lc: 0 });
  assert.deepEqual(J(app.beTotals()), { tot: 104, dn: 19 });
});

test("việc chưa làm tự sang hôm nay, không dồn", () => {
  // 6/10 và 7/10 dành cả ngày cho việc khác
  const app = load("2026-10-08");
  assert.deepEqual(ids(app, "2026-10-06"), [], "ngày đã qua chỉ hiện việc đã làm");
  assert.deepEqual(ids(app, "2026-10-07"), []);
  assert.deepEqual(ids(app, "2026-10-08"), ["w02-map-comparison", "w04-hashmap-note"], "hôm nay nhận việc của 6/10 và 7/10, chỉ đủ 2 ô");
  assert.deepEqual(ids(app, "2026-10-09"), ["w04-stream-lab", "w04-errors-money"]);
  assert.deepEqual(J(app.lagCounts()), { be: 2, lc: 4 });
  // DSA cũng cuộn: thứ Năm làm Codility, bài 6/10–7/10 sang thứ Sáu (2 bài/ngày ở Tuần 4)
  assert.deepEqual(J(app.ROLL.cod["2026-10-08"]), [3]);
  assert.deepEqual(lcRoll(app, "2026-10-08"), []);
  assert.deepEqual(lcRoll(app, "2026-10-09"), [153, 33]);
  // Ngày đã qua vẫn tính phần chưa làm (để chuỗi ngày và bản đồ trung thực)
  const st = J(app.dayStats(app.fromIso("2026-10-07")));
  assert.equal(st.beTot, 1); assert.equal(st.beDone, 0);
  assert.equal(st.dsTot, 2); assert.equal(st.dsDone, 0);
});

test("đã tích là xong hẳn, làm trước được, không phải tích lại", () => {
  const app = load("2026-10-08");
  tick(app, "w04-stream-lab", "2026-10-07");   // hôm qua làm trước 1 task
  tick(app, "w04-errors-money", "2026-10-08"); // hôm nay làm 1 task
  assert.deepEqual(ids(app, "2026-10-07"), ["w04-stream-lab"], "ngày đã qua hiện việc đã làm hôm đó");
  assert.deepEqual(ids(app, "2026-10-08"), ["w04-errors-money", "w02-map-comparison"]);
  assert.deepEqual(ids(app, "2026-10-09"), ["w04-hashmap-note", "w04-jvm-note"]);
  const later = futureIds(app, "2026-10-09");
  assert.ok(!later.includes("w04-errors-money") && !later.includes("w04-stream-lab"), "task đã tích không quay lại");
  assert.equal(J(app.aheadTasks(1))[0].i, app.IDX["w04-hashmap-note"]);
  // Tích task của ngày mai ngay hôm nay: nó hiện ở hôm nay, mai nhận task kế tiếp
  tick(app, "w04-hashmap-note", "2026-10-08");
  assert.deepEqual(ids(app, "2026-10-08"), ["w04-hashmap-note", "w04-errors-money"], "việc đã làm trong ngày xếp theo thứ tự hàng đợi");
  assert.deepEqual(ids(app, "2026-10-09"), ["w02-map-comparison", "w04-jvm-note"]);
});

test("ngày nghỉ ôn thi: không nhận việc, việc lùi sang ngày sau", () => {
  const app = load("2026-10-08");
  app.setOff(app.fromIso("2026-10-08"), false, true);
  assert.deepEqual(ids(app, "2026-10-08"), []);
  assert.deepEqual(J(app.ROLL.cod["2026-10-08"]), []);
  assert.deepEqual(ids(app, "2026-10-09"), ["w02-map-comparison", "w04-hashmap-note"]);
  const day = app.buildDay(app.fromIso("2026-10-08"));
  assert.ok(day.off && day.blocks.some(b => b.title === "Nghỉ backend"));
  assert.equal(J(app.dayStats(app.fromIso("2026-10-08"))).beTot, 0, "ngày nghỉ không tính thiếu");
  // Nghỉ tới hết Chủ nhật
  app.setOff(app.fromIso("2026-10-09"), true, true);
  for (const iso of ["2026-10-09", "2026-10-10", "2026-10-11"]) assert.deepEqual(ids(app, iso), [], iso);
  assert.deepEqual(ids(app, "2026-10-12"), ["w02-map-comparison"]);
  // Bỏ nghỉ
  app.setOff(app.fromIso("2026-10-09"), false, false);
  assert.deepEqual(ids(app, "2026-10-09"), ["w02-map-comparison", "w04-hashmap-note"]);
});

test("catch-up sprint tháng 12: bảo toàn thứ tự backlog, cắt và khôi phục task optional", () => {
  const app = load("2026-11-16");
  assert.deepEqual(ids(app, "2026-11-16"), ["w02-map-comparison"]);
  assert.equal(app.ROLL_LEFT.be.length, 0);
  const fin = app.beFinishDate();
  assert.ok(fin > app.fromIso("2026-12-01") && fin < app.OJT_START, "hàng đợi xong trước OJT với nhịp 4 task/tuần từ 14/12");
  assert.equal(app.weekOf(app.fromIso("2027-01-11")), 17);
  assert.ok(app.END_T >= fin);
  assert.ok(J(app.heatCols()).includes(17));
  assert.ok(app.buildDay(fin), "ngày nối dài dựng được");
  // Main hiện chạy catch-up sprint 01–30/12, nên giai đoạn 14–27/12 không còn là tuần nghỉ trống.
  for (let t = app.fromIso("2026-12-14"); t <= app.fromIso("2026-12-27"); t += app.DAY) {
    const assigned = ids(app, app.isoOf(t));
    assert.ok(assigned.every(id => !app.data.done[id] && !app.data.cut.includes(id)), app.isoOf(t));
    if (assigned.length) assert.ok([1,2,3,4,5,6].includes(app.dow(t)), "backlog chỉ vào ngày có capacity");
  }
  app.cutLowPriority();
  assert.deepEqual(J(app.data.cut).sort(), ["w13-m7-tracing", "w13-slo-runbook", "w16-oss-pr"], "task đã gộp / đã bỏ không bị tính là cắt");
  const all = Object.values(J(app.ROLL.be)).flat().map(i => app.SEQ[i].task.id);
  assert.ok(!all.includes("w13-slo-runbook"));
  assert.ok(app.beFinishDate() < fin, "cắt xong thì lịch ngắn lại");
  app.restoreCut();
  assert.equal(app.isoOf(app.beFinishDate()), app.isoOf(fin));
});

test("tới 13/12 2 task/ngày; từ 14/12 4 task/tuần, CN và Tết nghỉ, final OA sau lesson Codility cuối", () => {
  const app = load("2026-12-05");
  assert.equal(app.isoOf(app.FOCUS_START), "2026-12-14");
  for (let t = app.fromIso("2026-12-05"); t <= app.fromIso("2027-02-14"); t += app.DAY) {
    const iso = app.isoOf(t), d = app.dow(t), tet = iso >= "2027-02-04" && iso <= "2027-02-10";
    const be = app.beCap(t), lc = app.lcCap(t), cod = app.codCap(t);
    if (tet || d === 0) { assert.equal(be + lc + cod, 0, iso); continue; }
    if (iso === "2027-01-01") continue;
    if (t < app.FOCUS_START) {
      assert.equal(be, d === 6 ? 1 : 2, iso);
      assert.ok(lc <= 1, iso);
      assert.equal(cod, d === 4 ? 2 : 0, iso);
      assert.equal(lc + cod > 0, true, iso + ": mỗi ngày học có DSA");
    } else {
      assert.equal(be, [1, 2, 3, 4].includes(d) ? 1 : 0, iso + ": 1 task/ngày T2–T5");
      assert.equal(lc, [1, 3, 4].includes(d) ? 1 : 0, iso);
      assert.equal(cod, [2, 5].includes(d) ? 1 : 0, iso + ": Codility T3 và T6");
    }
  }
  const mon = app.buildDay(app.fromIso("2026-12-14"));
  assert.ok(mon.blocks.some(b => b.slot === "be1" && /Khối sâu A/.test(b.title)) && mon.blocks.some(b => /Khối sâu B/.test(b.title)), "1 task chia 2 khối");
  assert.ok(app.buildDay(app.fromIso("2026-12-18")).blocks.some(b => /^Buffer/.test(b.title)), "thứ Sáu là buffer");
  assert.ok(app.buildDay(app.fromIso("2026-12-19")).blocks.some(b => b.slot === "mock" && b.items.length), "thứ Bảy kiểm tra không AI");
  assert.ok(app.buildDay(app.fromIso("2026-12-20")).blocks.some(b => b.slot === "review"), "Chủ Nhật có retro tối");
  const day = app.buildDay(app.fromIso("2026-12-09"));
  assert.ok(day.blocks.some(b => b.s === "13:30" && /Cầu nối/.test(b.title)), "có cầu nối đầu giờ chiều");
  assert.ok(day.blocks.some(b => b.s === "16:45" && /vé ra/.test(b.title)), "có ôn + vé ra cuối chiều");
  assert.ok(day.blocks.some(b => b.slot === "en"), "thứ Tư có 1 giờ tiếng Anh");
  const when = id => Object.entries(J(app.ROLL.be)).find(([, l]) => l.some(i => app.SEQ[i].task.id === id))?.[0];
  const lastCod = Object.entries(J(app.ROLL.cod)).filter(([, l]) => l.length).map(([iso]) => iso).sort().pop();
  assert.ok(when("b-final-oa") > lastCod, "final OA đến sau lesson Codility cuối");
  assert.equal(when("b-fpt-starcamp"), "2026-12-05", "hỏi StarCamp ngay hôm nay");
  assert.ok(when("w16-m8-k6") < when("w13-video-readme") && when("w13-ai-usage") <= when("w13-video-readme"), "số liệu và ghi chú AI có trước video/README");
});

test("DSA: chỉ Easy/Medium, Codility giữ thứ tự và slot DSA hợp lệ", () => {
  const app = load("2026-10-06");
  // Kế hoạch gốc (đo độ chậm)
  assert.deepEqual(lcBase(app, "2026-10-06"), [153, 33]);
  assert.deepEqual(lcBase(app, "2026-10-12"), [143]);
  assert.equal(Object.values(J(app.DSA2)).flat().length, 49);
  for (const i of J(app.DSA_Q)) assert.notEqual(app.LC[i][3], "H");
  // Lịch cuộn: toàn bộ 98 bài và 15 lesson được xếp, mỗi bài 1 lần
  assert.deepEqual(lcRoll(app, "2026-10-06"), [153, 33]);
  const lc = Object.entries(J(app.ROLL.lc)).filter(([iso]) => iso >= "2026-10-06").flatMap(([, l]) => l);
  assert.equal(lc.length, 98); assert.equal(new Set(lc).size, 98);
  assert.equal(app.ROLL_LEFT.lc.length, 0);
  const cod = Object.entries(J(app.ROLL.cod)).filter(([iso, l]) => iso >= "2026-10-06" && l.length);
  const scheduledCod = cod.flatMap(([, l]) => l);
  assert.deepEqual([...scheduledCod, ...J(app.ROLL_LEFT.cod)], J(app.COD_ORDER), "các lesson đã xếp và còn chờ giữ đúng thứ tự");
  assert.equal(new Set(scheduledCod).size, scheduledCod.length, "không xếp trùng lesson");
  assert.ok(cod.every(([iso]) => { const d = app.dow(app.fromIso(iso)); return iso < "2026-12-14" ? d === 4 : [2, 5].includes(d); }), "Codility thứ Năm, từ 14/12 thứ Ba và thứ Sáu");
  assert.ok(cod.every(([iso]) => iso >= "2026-10-06"), "Codility không xuất hiện trước mốc rebase");
  // Các ngày có slot DSA phải chỉ chứa LeetCode, Codility hoặc review; không tạo item lạ.
  for (const iso of ["2026-10-10", "2026-12-16"]) {
    const block = app.buildDay(app.fromIso(iso)).blocks.find(b => b.slot === "dsa");
    assert.ok(block, "DSA slot tồn tại: " + iso);
    assert.ok(block.items.every(item => ["lc", "cod", "rev"].includes(item.kind)), "DSA item có kind hợp lệ: " + iso);
  }
  // Bỏ lỡ Codility L3 thứ Năm 8/10 → thứ Năm 15/10 vẫn là L3
  const late = load("2026-10-15");
  assert.deepEqual(J(late.ROLL.cod["2026-10-15"]), [3]);
  assert.deepEqual(J(late.ROLL.cod["2026-10-22"]), [4]);
});

test("thứ Bảy là Buffer, tuần thi không có task trong hàng đợi", () => {
  const app = load("2026-10-06");
  for (let t = app.REBASE; t <= app.fromIso("2027-01-10"); t += app.DAY) {
    const day = app.buildDay(t);
    const list = beIds(day);
    if (t >= app.fromIso("2026-12-01")) continue; // từ 1/12 nhịp theo giờ trường quản mọi ngày
    if (app.dow(t) === 6 && day.roll) {
      assert.equal(list.length, 0, day.iso);
      assert.ok(day.blocks.some(b => b.slot === "buffer" && b.s === "13:30"), day.iso);
    }
    if (day.w === 14 || day.w === 15) for (const id of list) assert.equal(app.IDX[id], undefined, id);
  }
});

test("ôn ngắt quãng: +1/+3/+7/+21/+60/+150, chấm dưới 2 thì ôn lại hôm sau", () => {
  const app = load("2026-10-06", false);
  const t = s => app.fromIso(s);
  app.data.done["w04-lambda"] = 1;
  app.seedCards("w04-lambda", t("2026-10-06"));
  const r = J(app.data.reviews);
  assert.deepEqual(r["w04-lambda#0"], { task: "w04-lambda", step: 0, due: "2026-10-07" });
  assert.deepEqual(J(app.dueCards(t("2026-10-07"))), ["w04-lambda#0"]);
  app.scoreCard("w04-lambda#0", 3, "", t("2026-10-07"));
  assert.equal(app.data.reviews["w04-lambda#1"].due, "2026-10-09");
  app.scoreCard("w04-lambda#1", 0, "quên mất", t("2026-10-09"));
  assert.equal(app.data.reviews["w04-lambda#1r2026-10-09"].due, "2026-10-10");
  app.scoreCard("w04-lambda#1r2026-10-09", 2, "", t("2026-10-10"));
  assert.equal(app.data.reviews["w04-lambda#2"].due, "2026-10-14");
  app.scoreCard("w04-lambda#2", 3, "", t("2026-10-14"));
  assert.equal(app.data.reviews["w04-lambda#3"].due, "2026-10-28");
  app.scoreCard("w04-lambda#3", 3, "", t("2026-10-28"));
  assert.equal(app.data.reviews["w04-lambda#4"].due, "2026-12-06", "+60 ngày tính từ lần học");
  app.scoreCard("w04-lambda#4", 3, "", t("2026-12-06"));
  assert.equal(app.data.reviews["w04-lambda#5"].due, "2027-03-06", "+150 ngày tính từ lần học");
  app.scoreCard("w04-lambda#5", 3, "", t("2027-03-06"));
  assert.equal(Object.keys(app.data.reviews).length, 7, "hết thang thì không tạo thêm thẻ");
  app.data.reviews["y#3"] = { task: "w04-lambda", step: 3, due: "2026-11-01" };
  app.scoreCard("y#3", 1, "", t("2026-11-01"));
  assert.equal(app.data.reviews["w04-lambda#3r2026-11-01"].due, "2026-11-15", "Mơ hồ: giữ mốc +21, gặp lại sau 14 ngày");
  app.data.reviews["x#0"] = { task: "x", step: 0, due: "2026-10-07" };
  assert.ok(!J(app.dueCards(t("2026-10-30"))).includes("x#0"), "task bị bỏ tích thì thẻ ôn không hiện");
});


test("single-page dashboard combines map, schedule, progress and task queue", () => {
  assert.match(INDEX_HTML, /id="studyModules"/);
  assert.match(INDEX_HTML, /id="payDialog"/);
  assert.doesNotMatch(INDEX_HTML, /<svg id="orbit"/);
  assert.match(INDEX_HTML, /<script src="\.\/skill-data\.js"><\/script>/);
  assert.doesNotMatch(INDEX_HTML, /<iframe/);
  assert.match(INDEX_HTML, /id="timeline"/);
  assert.match(INDEX_HTML, /id="overallPercent"/);
  assert.match(INDEX_HTML, /id="dashboardTasks"/);
  assert.match(INDEX_HTML, /function renderDashboardStats/);
  assert.match(INDEX_HTML, /function renderDashboardNext/);
  assert.match(INDEX_HTML, /\.legacy-workspace\{display:none!important\}/);
  assert.doesNotMatch(INDEX_HTML, /href="\.\/skill-universe\.html"/);
  const timeline = INDEX_HTML.match(/function renderTimeline\(day\)\{([\s\S]*?)\n\}/)?.[1] || "";
  assert.doesNotMatch(timeline, /reviewHTML|retroHTML|Tự chấm|Giải thích từ trí nhớ/);
});
test("curated learning resources cover existing task IDs with YouTube destinations", () => {
  const RESOURCE_SRC = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  assert.doesNotThrow(() => new vm.Script(RESOURCE_SRC));
  const ctx = vm.createContext({});
  vm.runInContext(RESOURCE_SRC, ctx);
  const roadmapIds = [...INDEX_HTML.matchAll(/K\("([^"]+)"/g)].map(match => match[1]);
  assert.ok(roadmapIds.length >= 140);
  for (const id of roadmapIds) {
    const items = ctx.learningResourcesForTask(id, id, "be");
    if (ctx.learningResourceCategoryForTask(id, id, "be") === "none") { assert.equal(items.length, 0); continue; }
    assert.ok(items.length > 0, "missing learning link for " + id);
    assert.ok(items.every(item => /^https:\/\/www\.youtube\.com\//.test(item.url) || (item.type === "doc" && /^https:\/\/(builder\.aws\.com|www\.baeldung\.com|skillbuilder\.aws|aws\.amazon\.com|developer\.confluent\.io|jenkov\.com)\//.test(item.url))), "non-YouTube or unsafe URL for " + id);
  }
  const aws = ctx.learningResourcesForTask("w12-aws-student", "Xác minh AWS Student Rewards; mỗi tuần đăng 1 bài về MiniPay", "be");
  assert.ok(aws.every(item => item.type === "doc"), "admin task should point to official docs, not videos");
  const money = ctx.learningResourcesForTask("w01-x", "static, final, immutable class: viết Money bằng BigDecimal", "be");
  assert.equal(money[0].url, "https://www.youtube.com/watch?v=i5eZHUDbMiA");
  const step2 = ctx.learningResourcesForTask("w06-x", "Spring Boot REST cho MiniPay [P2]; thêm validation", "be")[1];
  assert.equal(step2.type, "search");
  assert.ok(step2.url.endsWith("&sp=EgIYAw%253D%253D"), "step 2 search should filter 4–20 minute videos");
  assert.doesNotMatch(decodeURIComponent(step2.url), /MiniPay|P2|validation/);
  for (const id of ["lc-217","lc-121","lc-200","cod-1","cod-10"]) {
    const kind = id.startsWith("lc-") ? "lc" : "cod";
    const items = ctx.learningResourcesForTask(id, id, kind);
    assert.ok(items.length > 0, "missing study link for " + id);
    assert.ok(items[0].url.includes("youtube.com"), "missing YouTube target");
  }
});
test("learning resources render under schedule tasks and Skill Universe TODOs", () => {
  assert.match(INDEX_HTML, /learning-resources\.js/);
  assert.match(INDEX_HTML, /learningResourcesHtml\(it\.id,it\.text,it\.kind\)/);
  assert.match(INDEX_HTML, /\.video-links/);
});
test("daily timetable divides a block into explicit task sub-slots", () => {
  assert.match(INDEX_HTML, /function splitTaskTime\(start,end,count\)/);
  assert.match(INDEX_HTML, /slot-index/);
  const timeFn = INDEX_HTML.match(/function splitTaskTime\(start,end,count\)\{([\s\S]*?)\n\}/)?.[1] || "";
  assert.match(timeFn, /Math\.floor\(duration\/n\)/);
  assert.match(timeFn, /remainder/);
});

test("task sub-slot splitter preserves total minutes without overlap", () => {
  const app = load("2026-12-05", false);
  const slots = J(app.splitTaskTime("13:30", "14:30", 3));
  assert.deepEqual(slots.map(s => [s.start,s.end,s.minutes]), [
    ["13:30","13:50",20], ["13:50","14:10",20], ["14:10","14:30",20]
  ]);
  assert.equal(slots[0].from, 810);
  assert.equal(slots.at(-1).to, 870);
  assert.equal(slots.reduce((n,s)=>n+s.minutes,0),60);
});
test("non-learning calendar markers do not show irrelevant YouTube lessons", () => {
  const RESOURCE_SRC = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const ctx = vm.createContext({});
  vm.runInContext(RESOURCE_SRC, ctx);
  assert.deepEqual(J(ctx.learningResourcesForTask("2026-12-07|review","Weekly review","review")), []);
  assert.deepEqual(J(ctx.learningResourcesForTask("2026-12-07|plan","Plan next week","plan")), []);
});


test("video resources use researched YouTube courses for Java, Spring Boot 4, PostgreSQL, idempotency and DSA", () => {
  const RESOURCE_SRC = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const ctx = vm.createContext({});
  vm.runInContext(RESOURCE_SRC, ctx);
  const java = J(ctx.learningResourcesForTask("w01-oop","OOP, equals/hashCode and Java object references","be"));
  assert.match(java[0].url, /7ky-sSkSXbk/);
  assert.match(java[0].title, /Java Programming Full Course/);
  const spring = J(ctx.learningResourcesForTask("w06-m0-init","Create a Spring Boot 4 project and configure the application","be"));
  assert.match(spring[0].url, /ABEEqNEGc7w/);
  const resourceServer = J(ctx.learningResourcesForTask("w08-m2-resource-server","Spring Security 7 JWT OAuth2 Resource Server","be"));
  assert.match(resourceServer[0].url, /xEkzWRcxMl8/, "Resource Server cần video JWT/Resource Server, không phải video form login");
  const security = J(ctx.learningResourcesForTask("w08-security-chain","Spring Security 7 filter chain","be"));
  assert.match(security[0].url, /IqW6NVxPaTc/);
  const postgres = J(ctx.learningResourcesForTask("w07-pg-mvcc-isolation","PostgreSQL MVCC and transaction isolation","be"));
  assert.match(postgres[0].url, /KoULlXKK1H8/);
  const idem = J(ctx.learningResourcesForTask("w10-m4-idempotency","Implement idempotency keys for duplicate payment retries","be"));
  assert.match(idem[0].url, /m6DtqSb1BDM/);
  const saga = J(ctx.learningResourcesForTask("w10-m4-saga","Implement Saga compensation for payment failure","be"));
  assert.match(saga[0].url, /d2z78guUR4g/);
  const outbox = J(ctx.learningResourcesForTask("w11-m5-outbox","Implement Transactional Outbox and solve dual-write","be"));
  assert.match(outbox[0].url, /5YLpjPmsPCA/);
  const dsa = J(ctx.learningResourcesForTask("lc-1","Two Sum","lc"));
  assert.match(dsa[0].url, /ADWPbock-7U/);
  assert.match(dsa[1].url,/youtube.com\/results\?search_query=/);
});
test("Terraform tasks receive Terraform resources rather than generic ECS resources", () => {
  const RESOURCE_SRC = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const ctx = vm.createContext({});
  vm.runInContext(RESOURCE_SRC, ctx);
  assert.equal(ctx.learningResourceCategoryForTask("w12-terraform-base","Terraform AWS infrastructure as code","be"),"terraform");
  const result = J(ctx.learningResourcesForTask("w12-terraform-base","Terraform base infrastructure provider state plan apply","be"));
  assert.match(result[1].url,/terraform/i);
  assert.equal(ctx.learningResourceCategoryForTask("p2-m9","Distributed Systems notification service contract tests","be"),"systems");
});
test("video cards label the ordered lesson path and disclose YouTube search fallbacks", () => {
  const RESOURCE_SRC = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const ctx = vm.createContext({});
  vm.runInContext(RESOURCE_SRC, ctx);
  const html = ctx.learningResourcesHtml("w01-oop","Java OOP, equals and reference semantics","be");
  assert.match(html,/Lộ trình video cho task/);
  assert.match(html,/Bước 1/);
  assert.match(html,/Bước 2/);
  assert.match(html,/Tìm đúng video theo task/);
});

test("Collections and Streams no longer link to member-only Engineering Digest masterclass", () => {
  const RESOURCE_SRC = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const ctx = vm.createContext({});
  vm.runInContext(RESOURCE_SRC, ctx);
  const collections = J(ctx.learningResourcesForTask("w02-collections","Collections List Set Map HashMap","be"));
  assert.match(collections[0].url,/rH0winlka8A/);
  assert.match(collections[0].title,/Java Collections Tutorial/);
  assert.match(collections[1].url,/youtube.com\/results\?search_query=/);
  const streams = J(ctx.learningResourcesForTask("w03-stream-api","Stream API map filter reduce collect groupingBy","be"));
  assert.match(streams[0].url,/tj5sLSFjVj4/);
  assert.match(streams[1].url,/youtube.com\/results\?search_query=/);
  assert.doesNotMatch(RESOURCE_SRC,/Engineering Digest|PLA3GkZPtsafZZsLj0Tybu3y0HVl-hp1ea|92k5uokmW9o/);
});

test("orbit planets split every task into exactly one branch and resolve to a real task", () => {
  const app = load("2026-12-05", false);
  for (const n of app.NODES) {
    const { required, optional } = app.planetTasks(n);
    assert.deepEqual(required, app.NODE_TASKS[n.id].required.filter(id => !app.dropped(id)), n.id + ": only merged or retired tasks are left out");
    const ids = app.planetBranches(n).flatMap(b => b.ids);
    assert.deepEqual([...ids].sort(), [...required, ...optional].sort(), n.id);
    assert.equal(new Set(ids).size, ids.length, n.id + ": no task in two branches");
    assert.ok(ids.every(id => app.itemFor(id)), n.id + ": every moon opens a real task");
  }
});

test("lộ trình 12/2026: gộp/bỏ task, AWS lên P2, kỳ OJT, lịch tới hết 2027", () => {
  const app = load("2026-12-05");
  const when = id => Object.entries(J(app.ROLL.be)).find(([, l]) => l.some(i => app.SEQ[i].task.id === id))?.[0];
  const queued = Object.values(J(app.ROLL.be)).flat().map(i => app.SEQ[i].task.id);
  assert.ok(Object.keys(app.RETIRED).every(id => app.TASKS[id] && !queued.includes(id)), "task đã bỏ có thật và không vào hàng đợi");
  assert.ok(!queued.some(id => app.SUPERSEDED[id]), "task đã gộp không vào hàng đợi");
  for (const id of ["w12-terraform-base", "w12-oidc-deploy", "w13-banking-101"]) assert.equal(app.TASKS[id].pri, 2, id);
  for (const id of ["w12-aws-student", "w16-alumni-nab", "b-human-mock", "w13-iso20022"]) assert.ok(when(id), id + " có lịch");
  assert.ok(when("w13-banking-101") < when("w12-terraform-base"), "banking 101 và việc nghề nghiệp được kéo lên trước phần AWS");
  assert.equal(app.QUEUE_END.at(-1), "b-final-oa");
  assert.equal(app.HORIZON, app.fromIso("2027-12-31"));
  assert.equal(app.isoOf(app.OJT_START), "2027-05-10");
  for (let t = app.OJT_START; t <= app.OJT_END; t += app.DAY) {
    const d = app.dow(t), iso = app.isoOf(t);
    assert.equal(app.beCap(t), d === 6 ? 1 : 0, iso + ": trong OJT chỉ 1 task sáng thứ Bảy");
    assert.equal(app.lcCap(t), [1, 3].includes(d) ? 1 : 0, iso);
    assert.equal(app.codCap(t), 0, iso);
  }
  assert.ok(app.buildDay(app.fromIso("2027-06-08")).blocks.some(b => /OJT/.test(b.title)), "ngày OJT hiện khung OJT");
  assert.deepEqual([...app.RV_GAPS], [1, 2, 4, 14, 39, 90]);
});

test("HUD và Task tiếp theo theo đúng thứ tự lịch cuộn, kể cả task được kéo lên trước", () => {
  const app = load("2026-12-07", false);
  const today = ids(app, "2026-12-07").filter(id => !app.data.done[id]);
  const next = app.rolledNext(4).map(x => app.SEQ[x.i].task.id);
  assert.equal(next[0], "w12-aws-student", "task kéo lên từ 6/12 là việc đầu tiên hôm nay");
  assert.equal(next[0], today[0], "HUD chỉ cùng task với khối Backend #1 của lịch");
  assert.equal(app.progressSummary(app.fromIso("2026-12-07")).next.id, next[0]);
  assert.equal(new Set(next).size, next.length, "không lặp task");
  assert.ok(next.every(id => !app.data.done[id] && !app.CUTSET.has(id) && !app.dropped(id)));
});
test("Ôn nhanh: 5 thẻ/ngày, từng thẻ một, không ô gõ chữ, câu hỏi lấy từ câu ôn hoặc vế Hiểu thật", async () => {
  const app = load("2026-12-08", false);
  await app.loadData(); app.buildPlan(); app.buildRoll();
  const t = app.fromIso("2026-12-08");
  const html = app.reviewHTML(t);
  assert.ok(app.dueCards(t).length > 5, "bản 14/10 có nhiều thẻ quá hạn");
  assert.equal((html.match(/data-card=/g) || []).length, 1, "từng thẻ một");
  assert.match(html, /Ôn nhanh · còn 5 thẻ/);
  assert.doesNotMatch(html, /<textarea/);
  assert.match(html, /data-score="0"[\s\S]*data-score="1"[\s\S]*data-score="3"/);
  for (const cid of app.dueCards(t).slice(0, 5)) app.scoreCard(cid, 3, "", t);
  const after = app.reviewHTML(t);
  assert.doesNotMatch(after, /data-card=/, "giới hạn 5 thẻ tính theo ngày, không theo lần render");
  assert.match(after, /xong 5 thẻ hôm nay/);
  assert.match(after, /data-act="rv-more"/);
  const id = Object.keys(app.TASKS).find(k => /Hiểu thật:/.test(app.TASKS[k].dod || ""));
  app.data.done[id] = 1; delete app.data.proof[id];
  app.data.reviews = { [id + "#0"]: { task: id, step: 0, due: "2026-12-08" } };
  const clause = app.TASKS[id].dod.match(/Hiểu thật:\s*(.+?)(?:\.\s|\.?$)/)[1];
  assert.ok(app.reviewHTML(t).includes(clause.slice(1, 30)), "dùng vế Hiểu thật làm câu hỏi");
  app.data.proof[id] = { q: ["Câu tự viết?"] };
  assert.match(app.reviewHTML(t), /Câu tự viết\?/);
});
test("planet progress, suggested dates and XP read only from data.done", () => {
  const app = load("2026-12-05", false);
  const java = app.NODES.find(n => n.id === "java");
  const before = app.planetProgress(java), xp0 = app.xpInfo();
  const id = app.planetTasks(java).required.find(x => !app.data.done[x]);
  const dates = app.plannedDates();
  const next = app.SEQ.find(s => !app.data.done[s.task.id] && !app.CUTSET.has(s.task.id) && !app.dropped(s.task.id));
  assert.equal(dates["b-fpt-starcamp"], "2026-12-05", "StarCamp inquiry is pulled to today");
  assert.equal(dates[next.task.id], "2026-12-07", "oldest backlog task follows on the next school day");
  assert.ok(Object.values(dates).every(iso => iso >= "2026-12-05"), "suggestions never point to the past");
  app.data.done[id] = 1;
  assert.equal(app.planetProgress(java).done, before.done + 1);
  assert.equal(app.xpInfo().xp, xp0.xp + 40);
  assert.ok(app.xpInfo().level >= xp0.level);
  assert.equal(app.planetOf(id).id, "java");
});
test("tutorPrompt: chưa tích là gia sư, đã tích là kiểm tra bằng câu hỏi ôn", () => {
  const app = load("2026-12-08");
  assert.ok(app.tutorPrompt("w13-ai-usage").includes("<DÁN>"));
  tick(app, "w13-ai-usage", "2026-12-08");
  app.data.proof["w13-ai-usage"] = { url: "https://github.com/x/minipay/pull/7", reason: "", q: ["Vì sao test này đỏ?"], at: "2026-12-08" };
  const done = app.tutorPrompt("w13-ai-usage");
  assert.ok(done.includes("Vì sao test này đỏ") && !done.includes("<DÁN>"));
  assert.equal(app.tutorPrompt("khong-co"), "");
});
test("Chuỗi ngày: mỗi tuần được lỡ 1 buổi, lỡ 2 buổi liền mới đứt; Ngày tối thiểu giữ chuỗi nhưng không cộng", () => {
  const app = load("2026-12-18", false);
  const queue = app.SEQ.map(s => s.task.id).filter(id => !app.CUTSET.has(id) && !app.dropped(id));
  const cap = iso => app.dayStats(app.fromIso(iso)).beTot;
  const full = iso => { for (let k = cap(iso); k > 0; k--) tick(app, queue.find(id => !app.data.done[id]), iso); };
  ["2026-12-14", "2026-12-15", "2026-12-17"].forEach(full);
  assert.ok(cap("2026-12-16") > 0, "thứ Tư 16/12 là buổi học");
  assert.deepEqual(J(app.streak()), { n: 3, repair: false }, "lỡ thứ Tư vẫn giữ chuỗi");
  app.data.mvd["2026-12-16"] = 1;
  assert.equal(app.streak().n, 3, "Ngày tối thiểu không cộng ngày");
  delete app.data.mvd["2026-12-16"];
  Object.keys(app.data.at).filter(id => app.data.at[id] === "2026-12-17").forEach(id => { delete app.data.done[id]; delete app.data.at[id]; });
  app.buildRoll();
  assert.equal(app.streak().n, 0, "lỡ thứ Tư và thứ Năm liền nhau thì đứt");
});
test("Ôn nhanh theo khoa học học tập: thẻ dễ quên trước, chấm khi đang đối chiếu, câu gợi ý có chủ đề, task hành chính không có thẻ", () => {
  const app = load("2026-12-08", false);
  const t = s => app.fromIso(s);
  ["w04-lambda", "w10-m4-webhook", "w06-beans", "w16-cv"].forEach(id => { app.data.done[id] = 1; });
  app.seedCards("w16-cv", t("2026-12-01"));
  assert.ok(!Object.values(app.data.reviews).some(c => c.task === "w16-cv"), "task hành chính không sinh thẻ ôn");
  app.data.reviews = {
    "w04-lambda#3": { task: "w04-lambda", step: 3, due: "2026-11-28" },
    "w10-m4-webhook#0": { task: "w10-m4-webhook", step: 0, due: "2026-12-06" }
  };
  assert.deepEqual(J(app.dueCards(t("2026-12-08"))), ["w10-m4-webhook#0", "w04-lambda#3"], "trễ 2 ngày ở mốc +1 dễ quên hơn trễ 10 ngày ở mốc +21");
  const html = app.reviewHTML(t("2026-12-08"));
  assert.equal((html.match(/data-card=/g) || []).length, 1, "từng thẻ một");
  assert.match(html, /<b>M4: webhook từ provider<\/b>/, "nhãn module kèm chủ đề");
  assert.match(html, /<li>Vì sao timestamp phải nằm trong phần được ký/);
  assert.match(html, /<details class="rv-reveal">(?:(?!<\/details>)[\s\S])*data-score="0"/, "nút chấm nằm trong phần đối chiếu");
  app.data.reviews = { "w06-beans#0": { task: "w06-beans", step: 0, due: "2026-12-08" } };
  assert.match(app.reviewHTML(t("2026-12-08")), /<li>Vì sao @Bean trong @Configuration/, "vế Ôn: thay vế Hiểu thật làm câu hỏi");
  app.data.reviews = {};
  assert.ok(app.mvdStatus(t("2026-12-08")).rv, "không có thẻ đến hạn thì Ngày tối thiểu không đòi thẻ ôn");
});
test("Thứ Bảy không AI gợi ý bài LeetCode đã giải 2–6 tuần trước", () => {
  const app = load("2026-12-26", false);
  const mock = iso => app.buildDay(app.fromIso(iso)).blocks.flatMap(b => b.items).find(i => /\|mock$/.test(i.id)).text;
  assert.doesNotMatch(mock("2026-12-26"), /Gợi ý bài giải lại/);
  app.data.done["lc-217"] = 1; app.data.at["lc-217"] = "2026-12-01";
  app.data.done["lc-242"] = 1; app.data.at["lc-242"] = "2026-12-20";
  assert.match(mock("2026-12-26"), /Gợi ý bài giải lại: Contains Duplicate$/, "bài giải 6 ngày trước chưa đến lúc giải lại");
});
test("Tiếng Anh từ 14/12 có ô tích và 20 XP; số liệu tuần có tiếng Anh và tỉ lệ nhớ chắc", () => {
  const app = load("2026-12-19", false);
  const en = iso => app.buildDay(app.fromIso(iso)).blocks.flatMap(b => b.items).find(i => i.kind === "en");
  assert.equal(en("2026-12-14").id, "2026-12-14|en");
  assert.equal(en("2026-12-19").id, "2026-12-19|en", "thứ Bảy dạy lại bằng tiếng Anh");
  const xp0 = app.xpInfo().xp;
  tick(app, "2026-12-14|en", "2026-12-14");
  assert.equal(app.xpInfo().xp, xp0 + 20);
  app.data.reviews = {
    "w04-lambda#0": { task: "w04-lambda", step: 0, due: "2026-12-15", doneAt: "2026-12-15", score: 3 },
    "w04-lambda#1": { task: "w04-lambda", step: 1, due: "2026-12-16", doneAt: "2026-12-16", score: 0 }
  };
  const st = J(app.weekStats(app.fromIso("2026-12-19")));
  assert.deepEqual([st.en, st.enD, st.rv, st.rvOk], [6, 1, 2, 1], "5 tối tiếng Anh + buổi dạy lại thứ Bảy");
  assert.equal(st.days, 3, "ngày có học: 14/12 tích tiếng Anh, 15 và 16/12 chấm thẻ");
  assert.equal(J(app.weekStats(app.fromIso("2026-12-12"))).days, 0, "tuần trước chưa học ngày nào");
  const retro = app.retroHTML(app.buildDay(app.fromIso("2026-12-20")));
  assert.ok(retro.includes("ngày có học 3/7 (tuần trước 0/7)"), retro);
  assert.ok(retro.includes("thẻ nhớ chắc 1/2 đã chấm (tuần trước 0/0)"), retro);
});
test("DSA xoắn ốc: sau bài nợ, vòng 1 chạm đủ 13 nhóm, mỗi nhóm 3 bài liền theo thứ tự nền tảng", () => {
  const app = load("2026-12-08", false);
  const q = J(app.DSA_Q), cats = q.map(i => app.catOf(i));
  assert.equal(new Set(q).size, q.length, "không bài nào lặp");
  const start = q.findIndex(i => app.LC[i][0] === 143);
  assert.deepEqual(cats.slice(start, start + 3), ["Linked List", "Linked List", "Linked List"]);
  assert.equal(new Set(cats.slice(start, start + 39)).size, 13, "vòng 1 có đủ 13 nhóm");
});
test("Gói ôn 7 ngày (F5): câu hỏi của task đã tích 7 ngày qua, ưu tiên câu tự viết", () => {
  const app = load("2026-12-19", false);
  assert.equal(app.weekPack(app.fromIso("2026-12-19")), "");
  tick(app, "w10-m4-webhook", "2026-12-15");
  tick(app, "w10-m4-saga", "2026-12-16");
  tick(app, "w04-lambda", "2026-12-08");
  app.data.proof["w10-m4-webhook"] = { url: "", reason: "x", q: ["Vì sao phải ký cả timestamp?"], at: "2026-12-15" };
  const p = app.weekPack(app.fromIso("2026-12-19"));
  assert.match(p, /\d\. M4: webhook từ provider: Vì sao phải ký cả timestamp\?/);
  assert.match(p, /\d\. M4: top-up \/ withdraw bằng saga có bước bù: Vì sao dùng saga/, "không có câu tự viết thì dùng vế Hiểu thật");
  assert.equal((p.match(/^\d+\. /gm) || []).length, 2, "task tích quá 7 ngày không vào gói");
});
// ===== Chế độ NVIDIA + nhịp Hardcore =====
// Test riêng cho chế độ NVIDIA / Hardcore; không sửa test cũ. loadNv nạp thêm vài hàm nội bộ mà API ở trên chưa xuất.
const API2 = `
;toast=function(){};
Object.assign(globalThis.__app,{HrSprint,HrView,getPlan:()=>nvPlan,NV_OA_DATE,NV_TASKS,OA_DRILLS,NV_PHASES,NV_NO_CARD,NO_CARD,HC_START,SEM5_START,oaCap,inHardcore,hcCaps,hcFrom,hcFree,modeNv,inModeId,paceSuggestion,weekRate,setMode,setIntensity,xpOf,ORBIT_RINGS_NV,ORBIT_RINGS,orbitRings,
  NV_AGENT_WEEKS:typeof NV_AGENT_WEEKS==="undefined"?[]:NV_AGENT_WEEKS,NV_AGENT_ORDER:typeof NV_AGENT_ORDER==="undefined"?[]:NV_AGENT_ORDER});`;
function loadNv(todayIso, { mode = "nab", intensity = "chuan", fixture = true, at = "2026-12-09T05:00:00.000Z" } = {}) {
  const [y, m, d] = todayIso.split("-").map(Number);
  const fixed = Date.UTC(y, m - 1, d, 5, 0, 0);
  const stores = new Map();
  const ctx = vm.createContext({ console, localStorage: { getItem: k => stores.get(k) ?? null, setItem: (k, v) => stores.set(k, String(v)), removeItem: k => stores.delete(k) } });
  vm.runInContext(`(()=>{const R=Date;const F=${fixed};class D extends R{constructor(...a){if(a.length)super(...a);else super(F);}static now(){return F;}}globalThis.Date=D;})();`, ctx);
  vm.runInContext(SKILL_SRC, ctx);
  vm.runInContext(HR_SRC, ctx);
  vm.runInContext(SRC + API + API2, ctx);
  const app = ctx.__app;
  app.buildSeq(); app.buildSlots();
  if (fixture) app.data = app.mergeData(app.emptyData(), app.migrateV1toV2(J(FIXTURE.done)));
  app.data.mode = mode; app.data.modeAt = mode === "nab" ? null : at;
  app.data.intensity = intensity; app.data.intensityAt = intensity === "chuan" ? null : at;
  app.buildPlan(); app.buildRoll();
  return app;
}
const nvIds = (app, iso) => J(app.ROLL.be[iso] || []).map(i => app.SEQ[i].task.id);
const allScheduled = (app, key, today) => Object.keys(app.ROLL[key]).sort().filter(iso => iso >= today).flatMap(iso => key === "be" ? nvIds(app, iso) : J(app.ROLL[key][iso]));

test("NVIDIA/Hardcore: mặc định giữ nguyên NAB + Chuẩn", () => {
  const app = loadNv("2026-12-09");
  assert.equal(app.data.mode, "nab");
  assert.equal(app.data.intensity, "chuan");
  assert.equal(app.emptyData().mode, "nab");
  assert.equal(app.emptyData().intensity, "chuan");
  assert.equal(app.inHardcore(Date.UTC(2026, 11, 14)), false);
  assert.ok(allScheduled(app, "be", "2026-12-09").every(id => !id.startsWith("nv-")), "NAB không xếp task nv-");
  assert.equal(allScheduled(app, "oa", "2026-12-09").length, 0, "NAB không xếp drill oa-");
  assert.ok(allScheduled(app, "cod", "2026-12-09").length > 0, "NAB vẫn có lesson Codility");
});

test("NVIDIA: hàng đợi chỉ có task nv- theo đúng thứ tự, OA drill vào ô Codility", () => {
  const app = loadNv("2026-12-09", { mode: "nvidia" });
  const order = J(app.NV_TASKS).map(t => t.id);
  const queue = allScheduled(app, "be", "2026-12-09");
  assert.ok(queue.length > 0);
  assert.ok(queue.every(id => id.startsWith("nv-")), "chỉ task nv-");
  assert.deepEqual(queue, order.filter(id => queue.includes(id)), "đúng thứ tự §7c");
  assert.equal(queue[0], "nv-register-check");
  const oa = allScheduled(app, "oa", "2026-12-09");
  assert.deepEqual(oa, J(app.OA_DRILLS).map(d => d.id).slice(0, oa.length), "drill theo thứ tự");
  assert.equal(oa[0], "oa-12");
  assert.equal(allScheduled(app, "cod", "2026-12-09").length, 0, "Codility chỉ chạy ở NAB");
  assert.ok(allScheduled(app, "lc", "2026-12-09").length > 0, "NeetCode dùng chung");
});

test("NVIDIA: đổi chế độ không làm mất tiến độ và ngày đã qua vẫn thấy việc đã làm", () => {
  const app = loadNv("2026-12-09");
  const doneBefore = J(app.data.done), proofBefore = J(app.data.proof), atBefore = J(app.data.at);
  const pastTask = Object.keys(app.data.done).find(id => app.data.done[id] && app.IDX[id] !== undefined && app.data.at[id] < "2026-12-09");
  assert.ok(pastTask, "fixture có task NAB đã làm trước hôm nay");
  const pastIso = app.data.at[pastTask];
  app.data.mode = "nvidia"; app.data.modeAt = "2026-12-09T05:00:00.000Z"; app.buildRoll();
  assert.deepEqual(J(app.data.done), doneBefore);
  assert.deepEqual(J(app.data.proof), proofBefore);
  assert.deepEqual(J(app.data.at), atBefore);
  assert.ok(nvIds(app, pastIso).includes(pastTask), "ngày đã qua vẫn hiện việc đã làm");
  // tích task nv- rồi quay về NAB: NAB y nguyên, nv- vẫn xong
  tick(app, "nv-register-check", "2026-12-09");
  app.data.mode = "nab"; app.data.modeAt = "2026-12-09T06:00:00.000Z"; app.buildRoll();
  assert.equal(app.data.done["nv-register-check"], 1);
  const again = loadNv("2026-12-09");
  tick(again, "nv-register-check", "2026-12-09");
  assert.deepEqual(J(app.ROLL.be), J(again.ROLL.be), "quay về NAB cho đúng hàng đợi NAB");
});

test("Hardcore: sức chứa theo loại ngày, chỉ từ 10/12/2026 và không đụng OJT, Chủ Nhật, lễ", () => {
  const hc = loadNv("2026-12-09", { intensity: "hardcore" });
  const std = loadNv("2026-12-09");
  const T = (y, m, d) => Date.UTC(y, m - 1, d);
  assert.deepEqual(J(hc.hcCaps(T(2026, 12, 14))), { be: 2, lc: 1, drill: 1 }, "Thứ Hai 14/12 không lên lớp");
  assert.equal(hc.beCap(T(2026, 12, 15)), 2);
  assert.equal(hc.lcCap(T(2026, 12, 15)), 1);
  assert.equal(hc.codCap(T(2026, 12, 15)), 1);
  assert.equal(hc.beCap(T(2026, 12, 19)), 1, "thứ Bảy 1 task");
  assert.equal(hc.beCap(T(2026, 12, 20)), 0, "Chủ Nhật 0");
  assert.equal(hc.beCap(T(2027, 1, 5)), 1, "ngày đi học 1 task");
  assert.equal(hc.beCap(T(2027, 2, 5)), 0, "Tết 0");
  assert.equal(hc.beCap(T(2027, 5, 15)), std.beCap(T(2027, 5, 15)), "OJT giữ nguyên");
  assert.equal(hc.beCap(T(2026, 12, 8)), std.beCap(T(2026, 12, 8)), "trước HC_START giữ lịch cũ");
  // đánh dấu nghỉ thì 0
  hc.data.off["2026-12-16"] = 1; assert.equal(hc.beCap(T(2026, 12, 16)), 0); assert.equal(hc.codCap(T(2026, 12, 16)), 0);
  // tổng sức chứa Hardcore (ngày học tự do) lớn hơn Chuẩn
  const sum = (a, f) => { let s = 0; for (let t = T(2026, 12, 14); t < T(2027, 1, 4); t += a.DAY) s += f(a, t); return s; };
  assert.ok(sum(hc, (a, t) => a.beCap(t)) > sum(std, (a, t) => a.beCap(t)));
});

test("Hardcore: ngày bật muộn hơn 10/12 thì tính từ ngày bật", () => {
  const app = loadNv("2026-12-20", { intensity: "hardcore", at: "2026-12-20T05:00:00.000Z" });
  const T = (y, m, d) => Date.UTC(y, m - 1, d);
  assert.equal(app.hcFrom(), T(2026, 12, 20));
  assert.equal(app.inHardcore(T(2026, 12, 18)), false);
  assert.equal(app.inHardcore(T(2026, 12, 22)), true);
});

test("NVIDIA + Hardcore: ngoài sprint, ngày học tự do có 2 task nv- + 1 drill + 1 bài NeetCode", () => {
  const app = loadNv("2026-12-28", { mode: "nvidia", intensity: "hardcore" });
  const day = app.buildDay(Date.UTC(2026, 11, 29));
  const items = day.blocks.flatMap(b => b.items);
  assert.equal(items.filter(it => it.kind === "be").length, 2);
  assert.equal(items.filter(it => it.kind === "drill").length, 1);
  assert.equal(items.filter(it => it.kind === "lc").length, 1);
  assert.equal(items.filter(it => it.kind === "cod").length, 0);
  assert.ok(items.filter(it => it.kind === "be").every(it => it.id.startsWith("nv-")));
});

test("Task nv- và drill oa-: id duy nhất, ưu tiên P1–P5, có tiêu chí 'Đạt khi', thẻ nhớ chỉ cho task học", () => {
  const app = loadNv("2026-12-09");
  const preserved = ["nv-register-check", "nv-fpt-ojt", "nv-py-oa-toolkit", "nv-cpp-oa-toolkit", "nv-complexity-limits", "nv-dsa-patterns", "nv-bits", "nv-os-proc", "nv-os-sync", "nv-os-deadlock", "nv-os-vm", "nv-c-pointers", "nv-c-ub", "nv-cpp-core", "nv-arch-cache", "nv-ds-c", "nv-c-memory", "nv-linux-git", "nv-shell-scripting", "nv-http-rest", "nv-regex-text", "nv-arch-pipeline", "nv-os-sched", "nv-py-semantics", "nv-py-concurrency", "nv-ml-basics", "nv-pytest", "nv-sql-basics", "nv-sql-window", "nv-weak-review-1", "nv-oa-debrief", "nv-nbody-remeasure", "nv-bench-harness", "nv-cv", "nv-pitch", "nv-mock-tech-3", "nv-mock-tech-1", "nv-mock-tech-2", "nv-behavioral", "nv-weak-review-2", "nv-github-readme", "nv-eval-harness", "nv-fastapi-service", "nv-cuda-model", "nv-nsight", "nv-nbody-tiled-1", "nv-threads-classic", "nv-linux-tools", "nv-weak-review-3", "nv-referral", "nv-docker-basics", "nv-agent-basics", "nv-vision-basics", "nv-ml-pipeline", "nv-infer-bench", "nv-mpi-scaling", "nv-c-from-scratch", "nv-cuda-bandwidth", "nv-cuda-reduction-1", "nv-cuda-reduction-2", "nv-nbody-tiled-2", "nv-cpp-pool", "nv-lockfree-spsc", "nv-cuda-transpose", "nv-oss", "nv-lockfree-mpmc", "nv-cuda-scan", "nv-kmod-1", "nv-kmod-2", "nv-sgemm-1", "nv-sgemm-2", "nv-driver-concepts", "nv-allocator", "nv-epoll-server", "nv-ojt-list"];
  const ids = new Set(app.NV_TASKS.map(t => t.id));
  for (const id of preserved) assert.ok(ids.has(id), id + " lịch sử vẫn cần định nghĩa cũ");
  for (const id of ["nv-run-core", "nv-run-store", "nv-run-async", "nv-run-tools", "nv-run-compare", "nv-run-demo"]) assert.ok(ids.has(id), id + " thuộc cùng dự án agent-platform");
  for (let n=1;n<=58;n++) assert.ok(app.OA_DRILLS.some(t=>t.id==="oa-"+String(n).padStart(2,"0")), "giữ drill oa-"+n);
  const all = [...app.NV_TASKS, ...app.OA_DRILLS];
  assert.equal(new Set(all.map(t => t.id)).size, all.length, "id không trùng");
  for (const t of all) {
    assert.ok(/^nv-/.test(t.id) || /^oa-\d\d$/.test(t.id), t.id);
    assert.ok(t.pri >= 1 && t.pri <= 5, t.id + " ưu tiên");
    assert.match(t.dod, /Đạt khi/, t.id + " thiếu tiêu chí hoàn thành");
  }
  for (const t of app.NV_TASKS) assert.ok(app.NV_PHASES[t.ph], t.id + " thiếu pha");
  for (const id of app.NV_NO_CARD) assert.ok(app.NO_CARD.has(id), id);
  for (const d of app.OA_DRILLS) assert.ok(app.NO_CARD.has(d.id), d.id + " không tạo thẻ nhớ");
  assert.equal(app.xpOf("oa-12"), 30);
  assert.equal(app.xpOf("nv-cv"), 40);
});

test("Mỗi task nv- và drill oa- nằm trong đúng một hành tinh NVIDIA và có tài liệu học", () => {
  const app = loadNv("2026-12-09");
  const RES = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const rctx = vm.createContext({});
  vm.runInContext(RES, rctx);
  const all = [...app.NV_TASKS, ...app.OA_DRILLS];
  for (const t of all) {
    const owners = app.NODES.filter(n => (app.NODE_TASKS[n.id] || { required: [], optional: [] }).required.concat((app.NODE_TASKS[n.id] || { optional: [] }).optional).includes(t.id));
    assert.equal(owners.length, 1, t.id + " phải thuộc đúng một hành tinh");
    assert.equal(owners[0].track, "nvidia", t.id);
    const cat = rctx.learningResourceCategoryForTask(t.id, t.t, /^oa-/.test(t.id) ? "drill" : "be");
    const items = rctx.learningResourcesForTask(t.id, t.t, /^oa-/.test(t.id) ? "drill" : "be");
    if (cat === "none") { assert.equal(items.length, 0, t.id); continue; }
    assert.ok(items.length > 0, t.id + " thiếu tài liệu");
    assert.ok(items.every(it => /^https:\/\//.test(it.url)), t.id);
  }
  const ringIds = app.ORBIT_RINGS_NV.flatMap(r => r.ids);
  assert.deepEqual([...ringIds].sort(), J(app.NODES).filter(n => n.track === "nvidia").map(n => n.id).sort(), "mọi hành tinh NVIDIA có chỗ trên quỹ đạo");
  assert.deepEqual(J(app.orbitRings()), J(app.ORBIT_RINGS), "NAB dùng quỹ đạo cũ");
});

test("Chế độ và nhịp: normalize về mặc định khi lạ, merge theo dấu thời gian, nhập lại không đổi", () => {
  const app = loadNv("2026-12-09", { fixture: false });
  const n1 = app.normalize({ mode: "evil", modeAt: "không phải ngày", intensity: 7, intensityAt: 5, done: {} });
  assert.equal(n1.mode, "nab"); assert.equal(n1.modeAt, null); assert.equal(n1.intensity, "chuan"); assert.equal(n1.intensityAt, null);
  const n2 = app.normalize({ mode: "nvidia", modeAt: "2026-12-10T01:00:00.000Z", intensity: "hardcore", intensityAt: "2026-12-10T01:00:00.000Z", done: {} });
  assert.equal(n2.mode, "nvidia"); assert.equal(n2.intensity, "hardcore");
  const a = app.normalize({ mode: "nvidia", modeAt: "2026-12-10T01:00:00.000Z", done: {} });
  const b = app.normalize({ mode: "nab", modeAt: "2026-12-11T01:00:00.000Z", done: {} });
  assert.equal(app.mergeData(a, b).mode, "nab", "dấu thời gian mới hơn thắng");
  assert.equal(app.mergeData(b, a).mode, "nab", "không phụ thuộc thứ tự");
  assert.equal(app.mergeData(a, a).mode, "nvidia");
  const c = app.mergeData(a, b);
  assert.deepEqual(J(app.mergeData(c, b)), J(c), "gộp lần nữa không đổi");
  // dữ liệu cũ không có trường chế độ: giữ NAB + Chuẩn, task đã xong còn nguyên
  const old = app.mergeData(app.emptyData(), app.normalize({ done: { "w01-oop": 1 } }));
  assert.equal(old.mode, "nab"); assert.equal(old.intensity, "chuan"); assert.equal(old.done["w01-oop"], 1);
});

test("Retro: gợi ý đổi nhịp khi 2 tuần liền từ 85% (Chuẩn) hoặc dưới 60% (Hardcore), không tự đổi", () => {
  const SUN = "2026-12-27";
  // làm đủ sức chứa của 2 tuần 14/12–27/12 bằng đúng các task đầu hàng đợi
  const fill = (app, from, to) => {
    const queue = allScheduled(app, "be", SUN);
    let n = 0;
    for (let t = from; t <= to; t += app.DAY) for (let k = 0; k < app.beCap(t); k++) tick(app, queue[n++], app.isoOf(t));
  };
  const T = (m, d) => Date.UTC(2026, m - 1, d);
  const week = (app, t) => app.weekRate(t);

  const full = loadNv(SUN, { fixture: false });
  fill(full, T(12, 14), T(12, 27));
  assert.ok(week(full, T(12, 27)) >= 0.85 && week(full, T(12, 20)) >= 0.85);
  assert.equal(full.paceSuggestion(T(12, 27)), "hardcore");
  assert.doesNotMatch(full.retroHTML(full.buildDay(T(12, 27))), /set-intensity/);
  assert.equal(full.data.intensity, "chuan", "chỉ gợi ý, không tự đổi");

  const half = loadNv(SUN, { fixture: false });
  fill(half, T(12, 14), T(12, 20));
  assert.equal(half.paceSuggestion(T(12, 27)), null, "chỉ 1 tuần tốt thì chưa gợi ý");

  const weak = loadNv(SUN, { fixture: false, intensity: "hardcore" });
  assert.ok(week(weak, T(12, 27)) < 0.6 && week(weak, T(12, 20)) < 0.6);
  assert.equal(weak.paceSuggestion(T(12, 27)), "chuan");
  assert.match(weak.retroHTML(weak.buildDay(T(12, 27))), /Ưu tiên chữa lỗi/);
  assert.doesNotMatch(weak.retroHTML(weak.buildDay(T(12, 27))), /set-intensity/);
  assert.equal(weak.data.intensity, "hardcore", "chỉ gợi ý, không tự đổi");

  const ok = loadNv(SUN, { fixture: false, intensity: "hardcore" });
  fill(ok, T(12, 21), T(12, 27));
  assert.equal(ok.paceSuggestion(T(12, 27)), null, "một tuần từ 60% thì chưa gợi ý giảm tải");
});

// ===== Bổ sung 9/12/2026: thêm task và drill cho chế độ NVIDIA =====
test("Bổ sung 9/12: id mới không trùng, thứ tự task cũ giữ nguyên, giai đoạn liền khối, task ôn lại không tạo thẻ", () => {
  const app = loadNv("2026-12-09");
  const nv = J(app.NV_TASKS), oa = J(app.OA_DRILLS);
  assert.equal(new Set(nv.map(t => t.id)).size, nv.length);
  assert.equal(new Set(oa.map(t => t.id)).size, oa.length);
  const pos = id => nv.findIndex(t => t.id === id);
  // thứ tự NV0 sau lần đổi sang C++ ngày 10/12: bộ C++ ngay sau bộ Python đã xong, Python và SQL xuống cuối NV0
  const order = ["nv-py-oa-toolkit", "nv-cpp-oa-toolkit", "nv-complexity-limits", "nv-dsa-patterns", "nv-os-sync", "nv-linux-git", "nv-shell-scripting", "nv-http-rest", "nv-regex-text", "nv-py-semantics", "nv-sql-basics", "nv-sql-window", "nv-weak-review-1"];
  order.forEach((id, i) => { assert.ok(pos(id) >= 0, id); if (i) assert.ok(pos(id) > pos(order[i - 1]), id + " phải đứng sau " + order[i - 1]); });
  assert.ok(pos("nv-cpp-oa-toolkit") === pos("nv-py-oa-toolkit") + 1 && pos("nv-complexity-limits") === pos("nv-py-oa-toolkit") + 2 && pos("nv-dsa-patterns") === pos("nv-py-oa-toolkit") + 3);
  const phases = nv.filter(t=>["NV0","NV1","NV2"].includes(t.ph)).map(t => t.ph);
  assert.equal(phases.join("").replace(/NV(\d)/g, "$1").replace(/(\d)\1+/g, "$1"), "012", "task cũ còn lại vẫn giữ thứ tự NV0, NV1, NV2 sau khi đưa phần dùng chung sang tuần 3–8");
  for (const t of nv.concat(oa)) assert.ok(/^Đạt khi/.test(t.dod), t.id + " thiếu Đạt khi");
  for (const t of oa) assert.match(t.dod, /chép mọi câu sai|có 5 dòng rút kinh nghiệm|qua test mẫu|có chứng chỉ/, t.id);
  for (const id of ["nv-weak-review-1", "nv-weak-review-2", "nv-weak-review-3"]) {
    assert.ok(app.NV_NO_CARD.includes(id), id + " không tạo thẻ ôn");
    assert.ok(app.NO_CARD.has(id), id);
  }
  assert.ok(oa.every(t => app.NO_CARD.has(t.id)), "drill không tạo thẻ ôn");
});

test("Bổ sung 9/12: mock OA đến sớm và hàng đợi NVIDIA vẫn xong trước buổi rà soát 4/4", () => {
  const app = loadNv("2026-12-09", { mode: "nvidia", intensity: "hardcore" });
  const oaPos = id => app.OA_DRILLS.findIndex(t => t.id === id);
  for (const id of ["oa-13", "oa-16", "oa-49"]) assert.ok(oaPos(id) >= 0 && oaPos(id) < 25, id + " phải nằm trong 25 drill đầu");
  assert.ok(oaPos("oa-13") < oaPos("oa-16") && oaPos("oa-16") < oaPos("oa-49"));
  const lastNv = Object.keys(app.ROLL.be).sort().reverse().find(iso => J(app.ROLL.be[iso] || []).some(i => app.SEQ[i].task.id.startsWith("nv-")));
  assert.ok(lastNv <= "2027-03-15", "Hardcore phải xong task nv- trước 15/3/2027, thực tế " + lastNv);
  const chuan = loadNv("2026-12-09", { mode: "nvidia" });
  const lastC = Object.keys(chuan.ROLL.be).sort().reverse().find(iso => J(chuan.ROLL.be[iso] || []).some(i => chuan.SEQ[i].task.id.startsWith("nv-")));
  assert.ok(lastC <= "2027-04-30", "Chuẩn phải xong task nv- trước 30/4/2027, thực tế " + lastC);
  assert.deepEqual(allScheduled(app,"oa","2026-12-09").sort(),J(app.OA_DRILLS).map(t=>t.id).sort(),"mọi drill đều có ngày, không bỏ hay nhân đôi ID");
});

// ===== NVIDIA: thêm ô OA drill (9/12/2026) =====
test("NVIDIA: ô drill tăng (T3, T4, T6 và tối thứ Bảy), NeetCode T2 và T5, không ngày nào có cả hai", () => {
  const T = (y, m, d) => Date.UTC(y, m - 1, d);
  const caps = (a, t) => ({ lc: a.lcCap(t), drill: a.oaCap(t), cod: a.codCap(t), be: a.beCap(t) });
  for (const intensity of ["hardcore", "chuan"]) {
    const a = loadNv("2026-12-09", { mode: "nvidia", intensity });
    // tuần đi học 11/1–17/1/2027: T2 NeetCode, T3 drill, T4 drill, T5 NeetCode, T6 drill, T7 drill
    const week = [11, 12, 13, 14, 15, 16, 17].map(d => caps(a, T(2027, 1, d)));
    assert.deepEqual(week.map(c => c.lc), [1, 0, 0, 1, 0, 0, 0], intensity + ": NeetCode T2 và T5");
    assert.deepEqual(week.map(c => c.drill), [0, 1, 1, 0, 1, 1, 0], intensity + ": drill T3, T4, T6, T7");
    assert.ok(week.every(c => c.cod === 0), "NVIDIA không nhận lesson Codility");
    // không ngày nào có cả NeetCode lẫn drill (ô tối chỉ có 60')
    for (let t = T(2026, 12, 14); t <= T(2027, 4, 30); t += a.DAY) {
      const c = caps(a, t);
      const free = intensity === "hardcore" && t < T(2027, 1, 4);
      if (!free) assert.ok(!(c.lc && c.drill), intensity + " " + a.isoOf(t) + " có cả NeetCode và drill");
    }
  }
  const hc = loadNv("2026-12-09", { mode: "nvidia", intensity: "hardcore" });
  assert.equal(hc.beCap(T(2027, 1, 16)), 1, "thứ Bảy vẫn 1 task");
  assert.equal(hc.oaCap(T(2027, 1, 10)), 0, "Chủ Nhật 0");
  assert.equal(hc.oaCap(T(2027, 2, 6)), 0, "Tết 0");
  assert.equal(hc.oaCap(T(2027, 5, 15)), 0, "kỳ OJT giữ nguyên");
  hc.data.off["2027-01-13"] = 1; assert.equal(hc.oaCap(T(2027, 1, 13)), 0, "ngày đánh dấu nghỉ thì 0");
});

test("NVIDIA: khung giờ có ô drill thứ Tư và tối thứ Bảy, NAB và ngày đã qua giữ nguyên", () => {
  const T = (y, m, d) => Date.UTC(y, m - 1, d);
  const evening = day => day.blocks.find(b => b.s === "19:15" && b.e === "20:15");
  for (const intensity of ["hardcore", "chuan"]) {
    const a = loadNv("2026-12-09", { mode: "nvidia", intensity });
    for (const d of [13, 16]) {
      const blk = evening(a.buildDay(T(2027, 1, d)));
      assert.ok(blk, intensity + ": có ô 19:15–20:15 ngày " + d + "/1");
      assert.ok(blk.items.length > 0 && blk.items.every(it => it.kind === "drill"), intensity + ": ô chỉ nhận OA drill ngày " + d + "/1");
      assert.match(blk.title, /OA drill/);
    }
    // thứ Hai vẫn là NeetCode
    const mon = evening(a.buildDay(T(2027, 1, 11)));
    assert.ok(mon.items.every(it => it.kind === "lc"), intensity + ": thứ Hai là NeetCode");
  }
  // NAB: thứ Tư vẫn NeetCode, thứ Bảy không có ô drill
  for (const intensity of ["hardcore", "chuan"]) {
    const n = loadNv("2026-12-09", { mode: "nab", intensity });
    assert.equal(n.oaCap(T(2027, 1, 13)), 0);
    assert.equal(n.lcCap(T(2027, 1, 13)), 1, "NAB thứ Tư vẫn NeetCode");
    assert.equal(n.codCap(T(2027, 1, 16)), 0, "NAB thứ Bảy không thêm Codility");
    assert.equal(n.codCap(T(2027, 1, 13)), 0);
  }
  // ngày đã qua giữ lịch cũ: đứng ở 20/1/2027, thứ Tư 13/1 đã qua còn NeetCode, thứ Tư 27/1 là drill
  const late = loadNv("2027-01-20", { mode: "nvidia", intensity: "hardcore" });
  assert.equal(late.lcCap(T(2027, 1, 13)), 1, "ngày đã qua giữ nguyên");
  assert.equal(late.oaCap(T(2027, 1, 13)), 0);
  assert.equal(late.lcCap(T(2027, 1, 27)), 0);
  assert.equal(late.oaCap(T(2027, 1, 27)), 1);
});

test("NVIDIA: 58 drill cũ giữ hạn 31/3, mọi drill mới vẫn có ngày ở cả hai nhịp", () => {
  for (const intensity of ["hardcore", "chuan"]) {
    const a = loadNv("2026-12-09", { mode: "nvidia", intensity });
    const days = Object.keys(a.ROLL.oa).filter(k => k >= "2026-12-09" && (a.ROLL.oa[k] || []).length).sort();
    const all=days.flatMap(k=>J(a.ROLL.oa[k]));
    assert.deepEqual(all.slice().sort(),J(a.OA_DRILLS).map(t=>t.id).sort());
    const legacy=days.filter(k=>a.ROLL.oa[k].some(id=>Number(id.slice(3))<=58));
    assert.ok(legacy.at(-1) <= "2027-03-31", intensity + ": drill cũ cuối " + legacy.at(-1));
  }
});

// ===== NVIDIA: ô drill 60' ngày không lên lớp =====
test("NVIDIA: mọi đề mock 60' nằm trong khối dài ít nhất 60', ngày không lên lớp có ô drill 60', NAB vẫn 45'", () => {
  const T = (y, m, d) => Date.UTC(y, m - 1, d);
  const mins = s => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
  for (const intensity of ["hardcore", "chuan"]) {
    const a = loadNv("2026-12-09", { mode: "nvidia", intensity });
    const mocks = J(a.OA_DRILLS).filter(t => /^Mock OA/.test(t.t)).map(t => t.id);
    for(const id of ["oa-13","oa-16","oa-48","oa-49","oa-19","oa-46","oa-21","oa-47"]) assert.ok(mocks.includes(id),id+" mock cũ vẫn còn");
    let seen = 0;
    for (const iso of Object.keys(a.ROLL.oa).filter(k => k >= "2026-12-09").sort()) {
      const hit = J(a.ROLL.oa[iso]).filter(id => mocks.includes(id));
      if (!hit.length) continue;
      const day = a.buildDay(a.fromIso(iso));
      for (const id of hit) {
        const blk = day.blocks.find(b => b.items.some(it => it.id === id));
        assert.ok(blk, intensity + " " + iso + ": mock " + id + " phải nằm trong một khối");
        assert.ok(mins(blk.e) - mins(blk.s) >= 60, intensity + " " + iso + ": mock " + id + " ở khối " + blk.s + "–" + blk.e);
        seen++;
      }
    }
    assert.equal(seen, mocks.length, intensity + ": mọi mock đều có ngày đủ giờ");
  }
  const nv = loadNv("2026-12-09", { mode: "nvidia", intensity: "hardcore" });
  const day = nv.buildDay(T(2026, 12, 15));
  const drill = day.blocks.find(b => b.s === "11:00");
  assert.equal(drill.e, "12:00", "ô drill ngày không lên lớp dài 60'");
  const lunch = day.blocks.find(b => b.s === "12:00");
  assert.ok(lunch && lunch.e === "13:30" && lunch.cat === "rest", "nghỉ trưa 12:00–13:30 vẫn 90'");
  for (let i = 1; i < day.blocks.length; i++) assert.equal(day.blocks[i].s, day.blocks[i - 1].e, "khối " + day.blocks[i].s + " phải nối khối trước");
  const nab = loadNv("2026-12-09", { mode: "nab", intensity: "hardcore" });
  assert.ok(nab.buildDay(T(2026, 12, 15)).blocks.find(b => b.s === "11:00" && b.e === "11:45"), "NAB vẫn 11:00–11:45");
});

// ===== 10/12/2026: code bấm giờ bằng C++, việc không cần cho intern NVIDIA xuống P4–P5 =====
test("Đổi sang C++ 10/12: drill code bằng C++, Python và SQL xuống cuối NV0, việc ngoài OA/phỏng vấn systems là tuỳ chọn", () => {
  const app = loadNv("2026-12-10", { mode: "nvidia", intensity: "hardcore" });
  const nv = J(app.NV_TASKS), oa = J(app.OA_DRILLS);
  const get = id => nv.concat(oa).find(t => t.id === id);
  const pos = id => nv.findIndex(t => t.id === id);
  const oaPos = id => oa.findIndex(t => t.id === id);
  assert.equal(get("nv-cpp-oa-toolkit").ph, "NV0");
  assert.equal(get("nv-cpp-oa-toolkit").pri, 1);
  // mọi bộ DSA và bộ bấm giờ dùng C++; chỉ đề REST còn Python
  for (const t of oa) {
    if (/^Bộ DSA theo chủ đề|^Bộ bấm giờ/.test(t.t)) assert.match(t.t, /bằng C\+\+/, t.id);
    if (/bằng Python/.test(t.t)) assert.ok(["oa-25", "oa-53"].includes(t.id), t.id + " không được bấm giờ bằng Python");
  }
  // Python và SQL đứng sau phần C/C++, OS, cache của NV0
  const lastCore = Math.max(...["nv-cpp-oa-toolkit", "nv-bits", "nv-os-vm", "nv-c-ub", "nv-cpp-core", "nv-arch-cache", "nv-ds-c", "nv-c-memory"].map(pos));
  for (const id of ["nv-py-semantics", "nv-py-concurrency", "nv-pytest", "nv-sql-basics", "nv-sql-window"]) {
    assert.ok(pos(id) > lastCore, id + " phải đứng sau phần C/C++ và OS");
    assert.ok(get(id).pri >= 3, id + " ưu tiên từ P3");
  }
  // việc không phục vụ trực tiếp OA hay phỏng vấn systems: nút "Cắt task tuỳ chọn" cắt được
  for (const id of ["nv-sql-window", "nv-fastapi-service", "nv-eval-harness", "nv-docker-basics", "nv-agent-basics", "nv-vision-basics", "nv-ml-pipeline"]) assert.ok(get(id).pri >= 4, id);
  for (const id of ["nv-c-ub", "nv-cpp-core", "nv-threads-classic", "oa-48"]) assert.equal(get(id).pri, 1, id);
  // mock C++ đến trước mock tổng duyệt; MCQ Python lùi về sau mock bổ sung B
  assert.ok(oaPos("oa-16") < oaPos("oa-48") && oaPos("oa-48") < oaPos("oa-49"));
  for (const id of ["oa-23", "oa-51"]) assert.ok(oaPos(id) > oaPos("oa-47"), id);
  // task C++ có tài liệu chính thức
  const RES = fs.readFileSync(new URL("../learning-resources.js", import.meta.url), "utf8");
  const rctx = vm.createContext({});
  vm.runInContext(RES, rctx);
  const items = rctx.learningResourcesForTask("nv-cpp-oa-toolkit", get("nv-cpp-oa-toolkit").t, "be");
  assert.ok(items.some(it => /cppreference\.com/.test(it.url)), "có cppreference");
});

// 13/12 · cùng bộ xếp lịch, trạng thái v2 và dữ liệu giả như các test phía trên.
test("Sprint NVIDIA: một ngân sách, chuyển khối Python chưa học sang C++ từ 14/12, 5 mock độc lập", () => {
  for (const intensity of ["chuan", "hardcore"]) {
    const a=loadNv("2026-12-13",{mode:"nvidia",intensity,fixture:false});
    const days=Object.values(a.getPlan()), used=[], mockDays=[], primary=[];
    let total=0, py=0;
    assert.equal(a.NV_OA_DATE,null);
    assert.equal(days.length,13);
    for (const d of days) {
      const scheduled=a.buildDay(a.fromIso(d.iso));
      assert.equal(scheduled.blocks.reduce((m,b)=>{
        const mins=t=>+t.slice(0,2)*60 + +t.slice(-2);
        return m+mins(b.e)-mins(b.s);
      },0),d.iso==="2026-12-25"?120:180);
      const ordered=[...d.blocks].sort((x,y)=>x.from-y.from);
      for(let i=1;i<ordered.length;i++) assert.ok(ordered[i].from>=ordered[i-1].from+ordered[i-1].size,d.iso+" không chồng giờ");
      assert.equal(d.blocks.filter(b=>a.HrSprint.python(b.kind)).reduce((m,b)=>m+b.size,0),d.iso==="2026-12-13"?30:0,d.iso+" giữ Python lịch sử, C++ cho sprint mới");
      if(d.iso!=="2026-12-13")assert.equal(d.blocks.filter(b=>b.kind==="cppOA").reduce((m,b)=>m+b.size,0),30);
      assert.ok(d.blocks.some(b=>!a.HrSprint.python(b.kind)&&!a.HrSprint.questions(b.kind,b.id).length&&b.size===(d.planVersion===3?45:30)),d.iso+" có một khối systems");
      const ids=scheduled.blocks.flatMap(b=>b.items.map(x=>x.id));
      assert.deepEqual(J(ids).sort(),[...nvIds(a,d.iso),...J(a.ROLL.oa[d.iso])].sort());
      assert.equal(a.ROLL.lc[d.iso].length+a.ROLL.cod[d.iso].length,0);
      for(const b of d.blocks){
        assert.ok(b.id);
        assert.equal(a.plannedDates()[b.id],d.iso);
        assert.ok(!used.includes(b.id));
        used.push(b.id);
        total+=b.size;if(b.language==="Python 3")py+=b.size;
        primary.push(...a.HrSprint.coding(b));
        assert.equal(b.planVersion,a.HrSprint.edition(d.iso),"lượt chưa bắt đầu dùng lịch hiện hành");
        if(a.HrSprint.mock(b.kind)){
          assert.equal(b.size,60);
          assert.equal(a.HrSprint.budget(b.kind,b.planVersion),60);
          assert.ok(a.HrSprint.questions(b.kind,b.id).length>=2);
          const html=vm.runInNewContext("f(b)",{f:a.HrView.label,b});
          assert.doesNotMatch(html,/challenges|stack|sort|binary|array|graph/i);
          mockDays.push(d.iso);
          const following=ordered[ordered.indexOf(b)+1];
          assert.ok(following&&a.HrSprint.follows[following.kind]===b.kind,"mock có khối chữa và biến thể riêng cùng ngày");
          assert.equal(following.size,45);
          assert.ok(following.from>=b.from+60,"không chữa trong giờ mock");
        }
      }
    }
    assert.deepEqual([total-py,py,total],[2250,30,2280]);
    assert.deepEqual(mockDays,["2026-12-15","2026-12-17","2026-12-19","2026-12-21","2026-12-23"]);
    assert.equal(primary.length,45,"inventory luyện tập không phải điều kiện sẵn sàng");
    assert.equal(new Set(primary).size,primary.length,"không tính bài lặp thành câu mới trong inventory");
    assert.equal(a.HrSprint.stats(a.data).eligible,false,"lên lịch đủ câu không tự đạt gate");
    for (const id of ["nv-vision-basics","nv-fastapi-service","nv-ml-pipeline","nv-nbody-remeasure","nv-sql-window","nv-shell-scripting","nv-docker-basics","nv-agent-basics","nv-register-check"]){
      assert.ok(a.plannedDates()[id]>"2026-12-25",id);
      assert.ok(!a.data.done[id]&&!a.data.cut.includes(id));
    }
  }
});

test("Không khởi động lại sprint, không dồn ngày nghỉ, không đổi proof Python hay lịch NAB",()=>{
  const a=loadNv("2026-12-16",{mode:"nvidia",fixture:false});
  const id="nv-py-oa-toolkit",date="2026-12-12";
  a.data.proof[id]={reason:"Python",url:"",q:["test"],at:date};
  a.data.done[id]=1;a.data.at[id]=date;
  a.data.off["2026-12-18"]=1;a.data.cut=["nv-fastapi-service"];
  a.buildRoll();
  const p=J(a.data.proof),before=J(a.data.at);
  assert.equal(Object.keys(a.getPlan())[0],"2026-12-16");
  assert.equal(a.getPlan()["2026-12-18"].blocks.length,0);
  assert.equal(a.getPlan()["2026-12-19"].blocks.reduce((s,b)=>s+b.size,0),180,"nghỉ hôm trước không tăng giờ hôm sau");
  assert.equal(a.HrSprint.stats(a.data).cpp.length,0);
  assert.ok(nvIds(a,date).includes(id));
  const dates=J(a.plannedDates());
  a.setMode("nab");
  assert.equal(Object.keys(a.getPlan()).length,0);
  const other=loadNv("2026-12-16",{fixture:false});
  other.data.off["2026-12-18"]=1;other.buildRoll();
  assert.deepEqual(nvIds(a,"2026-12-16"),nvIds(other,"2026-12-16"));
  a.setMode("nvidia");
  assert.deepEqual(J(a.plannedDates()),dates);
  assert.deepEqual(J(a.data.at),before);assert.deepEqual(J(a.data.proof),p);
  assert.deepEqual(J(a.data.cut),["nv-fastapi-service"]);
  const plan=a.HrSprint.plan("2026-12-16",a.data,()=>true,"2026-12-17");
  assert.ok(plan["2026-12-16"].taper);
  assert.equal(plan["2026-12-16"].blocks.length,0);
});

test("Gộp log đo, bản chữa và lịch sử v2 không cho bản nháp ghi đè bản đầu",async()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}), h=a.HrSprint;
  const start=Date.parse("2026-12-13T02:00Z"), end=start+45*60000;
  const r={id:"oa-26",iso:"2026-12-13",slot:0,kind:"diag",start};
  const key=start+"-"+r.id, data=x=>({runs:{[key]:x}});
  const raw={...r,end,proof:"attempt_01_original.cpp",novelty:"new",level:0,cause:"edge",pattern:"sliding window",
    q:[{result:"ac",idea:2,submit:9,ac:10},{result:"wrong"}],impl:21,debug:8};
  const fixed={...raw,reviewed:end+5000,fix:"small counterexample"};
  const v=h.merge(data(raw),data(fixed));
  assert.deepEqual(J(h.merge(v,data(r))),J(v));
  assert.deepEqual(J(h.merge(data(r),v)),J(v));
  assert.equal(h.merge(v,data({...raw,proof:"replacement"})).runs[key].proof,raw.proof);
  const wrapped={app:"whatsuptoday-unified",version:1,data:{schemaVersion:2,hrSprint:v}};
  const merged=a.mergeData(a.data,a.importPayload(wrapped));
  const imported=a.mergeData(merged,a.importPayload({version:2,data:merged}));
  assert.deepEqual(J(imported.hrSprint),J(v));
  const generic=J(imported);
  delete generic.hrSprint.runs[key].pattern;
  a.data=generic;a.buildRoll();
  assert.equal(a.getPlan()["2026-12-14"].blocks.find(b=>b.slot===0).id,"oa-32","generic error keeps default drill order");
  a.data=imported;a.buildRoll();
  // The imported Dec 13 run is legacy v1. Its immutable schedule had no drill.
  // Do not silently consume oa-32 when calculating the next day's queue.
  assert.equal(a.getPlan()["2026-12-13"].planVersion,1);
  assert.ok(a.getPlan()["2026-12-13"].blocks.every(b=>b.kind!=="drill"));
  assert.equal(a.getPlan()["2026-12-14"].blocks.find(b=>b.slot===0).id,"oa-33","logged window pattern survives import");
  assert.equal(h.isMedium(a.getPlan()["2026-12-14"].blocks.find(b=>b.slot===0)),true);
  assert.equal(a.getPlan()["2026-12-13"].blocks[0].run.proof,raw.proof);
  const later=loadNv("2026-12-14",{mode:"nvidia",fixture:false});
  later.data=imported;later.buildRoll();
  assert.equal(later.getPlan()["2026-12-13"].blocks[0].run.fix,fixed.fix);
  assert.ok(later.plannedDates()["oa-26"]>"2026-12-25");
  const sync=fs.readFileSync(new URL("../skill-universe.html",import.meta.url),"utf8");
  const section=(a,b)=>sync.slice(sync.indexOf(a),sync.indexOf(b,sync.indexOf(a)));
  const ctx=vm.createContext({v,raw:data(raw)});
  vm.runInContext(HR_SRC+"\nconst MAX_ACTIVITY=500;\n"+
    section("function emptyRoot()","function readRoot()")+
    section("function mergeMode(","async function syncNow(")+
    section("function mergeImport(","document.getElementById(\"export\").onclick")+
    "\nlet data=emptyRoot();mergeCanonical({hrSprint:v});mergeImport({hrSprint:raw});globalThis.merged=data.hrSprint;",ctx);
  assert.deepEqual(J(ctx.merged),J(v));
});

test("Gate nội bộ chỉ tính C++ mới L0, đủ câu và đủ giờ, có rà nộp và giải thích",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia"}),h=a.HrSprint;
  const q={result:"ac",submit:8,ac:9},start=Date.parse("2026-12-16T12:15Z");
  const r={kind:"S",id:"oa-13",iso:"2026-12-16",slot:0,level:0,novelty:"new",start,end:start+3600000,
    q:[q,{...q,submit:33,ac:35}],review:6,scan:4,checked:true,order:"1,2",cause:"none",explained:true,reviewed:start+86400000};
  assert.ok(h.qualifies(r));
  for(const change of [{q:[q]},{q:[q,{...q,ac:61}]},{q:[q,{...q,result:"local"}]},{q:[q,{...q,submit:null}]},
    {novelty:"seen"},{novelty:"repeat"},{level:1},{review:0},{reviewed:null},{checked:false},{end:start+1},{explained:false},{cause:"language"}]){
    assert.equal(h.qualifies({...r,...change}),false,JSON.stringify(change));
  }
  const single={hrSprint:{runs:{a:r}}};
  assert.equal(h.stats(single).eligible,false);
  single.hrSprint.runs.b={...r,kind:"M",id:"oa-48",q:[...r.q,{result:"open"}],start:start+86400000,end:start+90000000};
  assert.equal(h.stats(single).eligible,false,"2/3 chỉ đạt 66,7%");
  Object.assign(single.hrSprint.runs.b,{q:[...r.q,{...q,submit:46,ac:48}],order:"1,2,3",reviewed:start+90100000});
  assert.equal(h.stats(single).eligible,true);
  const slugs=["diag","S","M","L"].flatMap(k=>[...h.questions(k,""),...h.questions(k,"",true)]);
  assert.equal(slugs.length,new Set(slugs).size);
});

test("Giữ giờ Python cũ và task xong hôm nay, ưu tiên đủ khối đo C++ còn lại",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const date="2026-12-13",start=Date.parse("2026-12-13T01:00Z"),old={started:start,updatedAt:start+1,prep:3,minutes:45};
  const fixed={...old,closed:start+2,updatedAt:start+4,result:"sample",reviewed:start+3,fix:"a".repeat(450)};
  const draft={...old,updatedAt:start+5,started:start+5,prep:4};
  const v=h.merge({[date]:fixed},{[date]:draft});
  assert.deepEqual(J(h.merge({[date]:draft},{[date]:fixed})),J(v));
  assert.equal(v[date].fix,fixed.fix);assert.equal(v[date].prep,7);
  a.data.hrSprint=v;a.buildRoll();
  assert.equal(a.getPlan()[date].blocks.length,0);
  assert.equal(h.stats(a.data).cpp.length,0);
  a.data.hrSprint={};
  const py="nv-py-oa-toolkit";a.data.done[py]=1;a.data.at[py]=date;
  a.buildRoll();
  assert.deepEqual(J(a.getPlan()[date].blocks.map(b=>b.kind)),["diag","tools"]);
});

test("Bài kiểm lại theo câu đã chữa, giữ đúng bộ sau xuất nhập và đổi đề",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const seen=new Set(["diag","S","A","M","B","L"].flatMap(k=>[...h.questions(k,""),...h.questions(k,"",true)]));
  for(const [kind,source] of Object.entries(h.follows)){
    const set=Object.values(a.getPlan()).flatMap(d=>d.blocks).find(b=>b.kind===source);
    assert.ok(set,source+" có mock trước lần chuyển giao");
    const start=Date.parse(set.iso+"T06:30Z");
    for(const alt of [false,true]){
      const q=h.questions(source,set.id).map((_,i)=>i?{result:"wrong",submit:22}:{result:"ac",submit:8,ac:9});
      const r={id:set.id,slot:set.slot,iso:set.iso,kind:source,planVersion:2,start,end:start+3600000,level:0,cause:"edge",alt,
        proof:"original",novelty:"new",q};
      const key=start+"-"+set.id, raw=entry=>({runs:{[key]:entry}});
      assert.equal(h.scorecard(r).submitted,q.length);assert.equal(h.scorecard(r).first,9);
      assert.equal(h.scorecard({...r,level:1}).solved,0);
      assert.equal(h.retest(kind,[r]),undefined);
      const variants=new Set();
      for(let pivot=0;pivot<q.length;pivot++){
        const fixed={...r,reviewed:r.end+1000,fix:"counterexample",pivot};
        const pair=h.retest(kind,[h.merge(raw(r),raw(fixed)).runs[key]]);
        assert.equal(pair,pivot+(alt?q.length:0));
        for(const swap of [false,true]){
          const slug=h.questions(kind,"",swap,pair)[0];
          assert.ok(slug&&!seen.has(slug)&&!variants.has(slug));
          variants.add(slug);
        }
      }
    }
  }
});

test("Lượt cũ không có version giữ timer, câu hỏi, proof và ngân sách cũ qua nhập lại",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const start=Date.parse("2026-12-13T02:00Z");
  const raw={id:"nv-py-oa-toolkit",kind:"py",iso:"2026-12-13",slot:2,start};
  const key=start+"-"+raw.id;
  const draft=h.normalize({runs:{[key]:raw}});
  assert.equal(draft.runs[key].planVersion,1,"unversioned là bản cũ, không tự nâng cấp");
  assert.equal(h.budget("py",1),60);
  assert.equal(h.budget("py",2),30);
  assert.equal(h.minutes("memory",1),30);
  assert.equal(h.minutes("tools",1),60);
  a.data.hrSprint=draft;a.buildRoll();
  const active=a.getPlan()[raw.iso].blocks.find(b=>b.id===raw.id);
  assert.equal(active.run.start,start);
  assert.equal(active.size,60);
  assert.equal(active.planVersion,1);
  const saved=J(a.data);
  const reloaded=loadNv("2026-12-13",{mode:"nvidia",fixture:false});
  reloaded.data=reloaded.normalize(saved);reloaded.buildRoll();
  const again=reloaded.getPlan()[raw.iso].blocks.find(b=>b.id===raw.id);
  assert.deepEqual(J(again),J(active),"reload không reset timer hay đổi slot của lượt đang mở");
  const ended={...raw,end:start+60*60000,level:0,novelty:"new",cause:"none",proof:"old-python-first.py",q:[{result:"local",idea:3,run:18,sample:29}]};
  const closed=h.merge(draft,{runs:{[key]:ended}});
  const reviewed=h.merge(closed,{runs:{[key]:{...ended,reviewed:ended.end+60000,fix:"old counterexample",explained:true}}});
  assert.equal(reviewed.runs[key].planVersion,1);
  assert.equal(reviewed.runs[key].proof,ended.proof);
  assert.deepEqual(J(reviewed.runs[key].q),J(closed.runs[key].q));
  assert.deepEqual(J(h.merge(reviewed,draft)),J(reviewed),"bản nháp cũ không làm mất bản chữa");
  assert.deepEqual(J(h.normalize(reviewed)),J(reviewed),"normalize idempotent");
  assert.equal(h.normalize({runs:{[key]:{...raw,planVersion:null}}}).runs[key].planVersion,1,"null từ bản export cũ được đọc như thiếu version");
  for(const planVersion of [0,3,-1,1.5,"2"]){
    const bad=h.normalize({runs:{[key]:{...raw,planVersion}}});
    assert.equal(bad.runs?.[key],undefined,"không nhận planVersion lạ: "+JSON.stringify(planVersion));
  }
  const v2={id:"oa-26",kind:"diag",iso:"2026-12-13",slot:0,start,planVersion:2};
  const v2key=start+"-"+v2.id;
  const oldClient={id:v2.id,kind:v2.kind,iso:v2.iso,slot:v2.slot,start,end:start+45*60000,
    level:0,novelty:"new",cause:"edge",proof:"v2-first.cpp",q:[{result:"ac",submit:9,ac:10},{result:"wrong"}]};
  for(const merged of [h.merge({runs:{[v2key]:v2}},{runs:{[v2key]:oldClient}}),h.merge({runs:{[v2key]:oldClient}},{runs:{[v2key]:v2}})]){
    assert.equal(merged.runs[v2key].planVersion,2,"client cũ bỏ trường version không hạ phiên bản lượt đã biết");
    assert.equal(merged.runs[v2key].start,start);
    assert.equal(merged.runs[v2key].proof,oldClient.proof);
    const withReview=h.merge(merged,{runs:{[v2key]:{...oldClient,reviewed:oldClient.end+60000,fix:"postmortem"}}});
    assert.equal(withReview.runs[v2key].planVersion,2);
    assert.equal(withReview.runs[v2key].fix,"postmortem");
  }
});

test("Ngày đã bắt đầu khoá đúng phiên bản; ngày chưa bắt đầu mới nhận ngân sách tăng cường",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const date="2026-12-13",start=Date.parse(date+"T02:00Z");
  const old={id:"oa-26",kind:"diag",iso:date,slot:0,start};
  a.data.hrSprint=h.normalize({runs:{[start+"-"+old.id]:old}});a.buildRoll();
  assert.equal(h.versionForDay(date,a.data),1);
  assert.deepEqual(J(a.getPlan()[date].blocks.map(b=>[b.kind,b.size,b.planVersion])),[["diag",60,1],["tools",60,1],["py",60,1]]);
  assert.ok(a.getPlan()["2026-12-14"].blocks.every(b=>b.planVersion===3));
  const legacyData=a.emptyData();legacyData.mode="nvidia";
  for(const legacy of [{updatedAt:start,started:start},{updatedAt:start,prep:1}]){
    legacyData.hrSprint=h.normalize({[date]:legacy});
    assert.equal(h.versionForDay(date,legacyData),1,"log Python cũ khoá ngày đã học");
  }
  legacyData.hrSprint={};
  for(const id of ["nv-py-oa-toolkit","oa-12","lc-1","cod-3"]){
    legacyData.done={[id]:1};legacyData.at={[id]:date};
    assert.equal(h.versionForDay(date,legacyData),1,"giữ thời lượng của ngày đã hoàn thành "+id);
    assert.equal(h.versionForDay("2026-12-14",legacyData),3,"lịch sử hôm qua không khoá ngày mới");
  }
  const fresh=a.emptyData();fresh.mode="nvidia";
  fresh.notes[date]="chưa học";fresh.proof["nv-cpp-oa-toolkit"]={reason:"ghi chú nháp"};
  assert.equal(h.versionForDay(date,fresh),2,"ghi chú không phải bằng chứng đã bắt đầu");
  const newRun={...old,planVersion:2,start:start+60000};
  fresh.hrSprint=h.normalize({runs:{[newRun.start+"-"+newRun.id]:newRun,[start+"-"+old.id]:old}});
  assert.equal(h.versionForDay(date,fresh),1,"lấy lượt hợp lệ đầu tiên theo thời gian, không theo thứ tự import");
  const firstNew={...newRun,start:start-60000};
  fresh.hrSprint=h.normalize({runs:{[start+"-"+old.id]:old,[firstNew.start+"-"+firstNew.id]:firstNew}});
  assert.equal(h.versionForDay(date,fresh),2,"lượt v2 đã bắt đầu cũng không bị đổi khi sync lượt v1 muộn hơn");
});

test("Một khối nhỏ không tự hoàn thành toàn bộ task nền; chỉ evidence độc lập mới được tính",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const block=Object.values(a.getPlan()).flatMap(d=>d.blocks).find(b=>b.id.startsWith("nv-")&&b.size===30&&!h.questions(b.kind,b.id).length);
  assert.ok(block,"có lát học 30 phút trên task nv- hiện hữu");
  const start=Date.parse(block.iso+"T10:00Z");
  const partial={id:block.id,kind:block.kind,iso:block.iso,slot:block.slot,planVersion:2,start,end:start+30*60000,
    novelty:"new",level:0,cause:"none",proof:"slice-test",q:[{result:"local"}]};
  assert.equal(h.completesTask(partial),false,"xong 30 phút không đồng nghĩa đạt toàn bộ Đạt khi");
  assert.equal(h.completesTask({...partial,criteriaMet:true}),true);
  for(const change of [{level:1},{novelty:"seen"},{novelty:"repeat"},{q:[{result:"wrong"}]},{end:undefined}]){
    assert.equal(h.completesTask({...partial,criteriaMet:true,...change}),false,JSON.stringify(change));
  }
  assert.equal(h.completesTask({...partial,planVersion:1}),true,"giữ nguyên cách đọc kết quả bản cũ");
  const key=start+"-"+partial.id;
  const stored=h.normalize({runs:{[key]:{...partial,criteriaMet:true}}});
  assert.equal(stored.runs[key].criteriaMet,true);
  assert.equal(h.normalize({runs:{[key]:partial}}).runs[key].criteriaMet,false);
});

test("Sau sprint ưu tiên một dự án JR2031453 theo dependency, bảo toàn backlog HPC và NAB",()=>{
  const a=loadNv("2026-12-28",{mode:"nvidia",fixture:false});
  assert.deepEqual(J(a.NV_AGENT_WEEKS),["NV3","NV4","NV5","NV6","NV7","NV8"]);
  const wanted=J(a.NV_AGENT_ORDER);
  assert.ok(wanted.length>6,"gồm nền tảng và các mốc dự án, không chỉ một danh sách headline");
  assert.equal(new Set(wanted).size,wanted.length);
  const project=["nv-run-core","nv-run-store","nv-run-async","nv-run-tools","nv-run-compare","nv-run-demo"];
  for(let i=0;i<project.length;i++){
    assert.ok(wanted.includes(project[i]),project[i]);
    if(i)assert.ok(wanted.indexOf(project[i-1])<wanted.indexOf(project[i]),"mốc dữ liệu/runtime đi trước công cụ và so sánh");
  }
  for(const week of a.NV_AGENT_WEEKS){
    assert.ok(a.NV_PHASES[week].taskIds.length,"tuần có task tích hợp được xếp lịch");
    for(const id of a.NV_PHASES[week].taskIds) assert.ok(a.TASKS[id],week+": task phải tồn tại");
  }
  const all=allScheduled(a,"be","2026-12-28");
  assert.deepEqual(all.slice(0,wanted.length),wanted,"không để NV0 cũ chặn hướng agent-platform sau sprint");
  for(const id of ["nv-nbody-remeasure","nv-kmod-1","nv-sgemm-1","nv-ojt-list"]){
    assert.ok(a.TASKS[id],id+" còn trong bản đồ");
    assert.ok(!a.data.done[id]&&!a.data.cut.includes(id),id+" không tự đánh dấu hoàn thành hoặc xoá");
  }
  const first=wanted[0];
  a.data.done[first]=1;a.data.at[first]="2026-12-28";a.data.proof[first]={reason:"independent proof"};
  a.buildRoll();
  const future=allScheduled(a,"be","2026-12-28").filter(id=>id!==first);
  assert.deepEqual(future.slice(0,wanted.length-1),wanted.slice(1),"hoàn thành một prerequisite không đảo thứ tự phần còn lại");
  const saved=J(a.data);
  a.setMode("nab");
  assert.ok(allScheduled(a,"be","2026-12-28").filter(id=>!a.data.done[id]).every(id=>!id.startsWith("nv-")),"mode NAB chỉ lên lịch mới cho NAB; NV đã xong hôm nay vẫn là lịch sử");
  a.setMode("nvidia");
  assert.equal(a.data.done[first],1);assert.equal(a.data.at[first],saved.at[first]);
  assert.deepEqual(J(a.data.proof[first]),saved.proof[first]);
});

test("Sync nhiều phiên bản trong một ngày giữ từng lượt gốc và không nhận thêm việc vượt ngân sách",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const date="2026-12-13",start=Date.parse(date+"T02:00Z");
  const diag={id:"oa-26",kind:"diag",iso:date,slot:0,start,planVersion:2,end:start+45*60000,
    level:0,novelty:"new",cause:"edge",proof:"diag-original.cpp",q:[{result:"ac",submit:9,ac:10},{result:"wrong"}]};
  const pyStart=Date.parse(date+"T11:00Z");
  const python={id:"nv-py-oa-toolkit",kind:"py",iso:date,slot:2,start:pyStart,end:pyStart+60*60000,
    level:0,novelty:"new",cause:"none",proof:"legacy-original.py",q:[{result:"local",idea:2,run:15,sample:20}]};
  const install=records=>{
    a.data.hrSprint=h.normalize({runs:Object.fromEntries(records.map(r=>[r.start+"-"+r.id,r]))});
    const before=J(a.data.hrSprint);a.buildRoll();
    assert.deepEqual(J(a.data.hrSprint),before,"xếp lịch không sửa bản gốc, proof hay phiên bản từng lượt");
    const day=a.getPlan()[date];
    assert.equal(day.planVersion,2,"phiên bản chính của ngày lấy từ lượt hợp lệ đầu tiên");
    assert.equal(day.blocks.filter(b=>b.run).length,records.length,"mọi lượt đã bắt đầu đều phải có đường xem lại");
    assert.ok(day.blocks.reduce((n,b)=>n+b.size,0)<=day.budget,"chỉ nhận thêm việc trong phần ngân sách còn lại");
    return day;
  };
  const mixed=install([diag,python]);
  const pyBlock=mixed.blocks.find(b=>b.run?.id===python.id);
  assert.deepEqual(J({kind:pyBlock.kind,language:pyBlock.language,size:pyBlock.size,planVersion:pyBlock.planVersion,from:pyBlock.from}),
    {kind:"py",language:"Python 3",size:60,planVersion:1,from:1080},"lượt Python cũ không biến thành tools/C++/30 phút của slot mới");
  assert.equal(pyBlock.run.proof,python.proof);
  const drillStart=Date.parse(date+"T03:15Z"),toolsStart=Date.parse(date+"T07:00Z");
  const drill={id:"oa-32",kind:"drill",iso:date,slot:1,planVersion:2,start:drillStart,end:drillStart+45*60000,
    level:0,novelty:"new",cause:"none",proof:"drill-original.cpp",q:[{result:"ac",submit:25,ac:27}]};
  const tools={id:"nv-cpp-oa-toolkit",kind:"tools",iso:date,slot:1,start:toolsStart,end:toolsStart+60*60000,
    level:0,novelty:"new",cause:"none",proof:"tools-original.cpp",q:[{result:"local"}]};
  const collided=install([tools,diag,drill]);
  const slotOne=collided.blocks.filter(b=>b.run&&b.slot===1).sort((x,y)=>x.from-y.from);
  assert.deepEqual(J(slotOne.map(b=>[b.id,b.kind,b.from,b.size,b.planVersion])),
    [[drill.id,"drill",615,60,2],[tools.id,"tools",840,60,1]],"cùng slot number nhưng khác lịch vẫn giữ cả hai lượt");
  assert.ok(collided.blocks.every(b=>b.run),"ba lượt đã chiếm đủ 180 phút, không tạo thêm task mới");
});

test("80/20 · tách 35 giờ chính khỏi 4 khối tùy chọn, ưu tiên phút mất thực tế",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  const days=Object.values(a.getPlan());
  let core=0,extra=0,count=0;
  for(const day of days){
    const left=h.remaining(day,a.data);
    core+=left.core;extra+=left.extra;
    for(const b of day.blocks)if(!h.isExtra(b))count+=h.coding(b).length;
    if(!left.extra)continue;
    const done=Object.fromEntries(day.blocks.filter(b=>!h.isExtra(b)).map(b=>[b.id,1]));
    assert.equal(h.remaining(day,{done}).next,undefined,"không ép học bù phần thêm");
    const b=day.blocks.find(h.isExtra);
    assert.match(a.HrView.label(b),/thêm/);
    b.run={start:1};
    assert.equal(h.remaining(day,a.data).next.id,b.id,"đang làm thì có thể quay lại");
  }
  assert.deepEqual([core,extra,count],[2100,180,41]);
  const r={id:"oa-26",iso:"2026-12-13",kind:"diag",start:1,end:45*60000+1,level:0,novelty:"new",cause:"edge",lost:4,q:[{result:"local"},{result:"local"}]};
  const slow={...r,cause:"debug",lost:13,pattern:"BFS",start:3};
  const history=[r,{...r,start:2},slow,{...r,cause:"logic",lost:44,level:1},{...r,kind:"pyA",lost:12},{...r,novelty:"repeat"}];
  assert.equal(h.focus(history),"debug");
  assert.equal(h.focus([r,r,{...slow,lost:8}]),"edge");
  const plan=h.plan("2026-12-14",{...a.data,hrSprint:{runs:{slow}}},()=>true,null);
  assert.equal(plan["2026-12-14"].blocks.find(b=>b.slot===0).id,"oa-39");
});

test("Mock theo tường thuật · mẫu số cố định, câu trống tính sai, trên 80% ở từng đề",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}),h=a.HrSprint;
  for(const [d,total,need] of [[15,27,22],[21,30,25]]){
    const day=a.getPlan()["2026-12-"+d],b=day.blocks.find(b=>h.mock(b.kind));
    const start=Date.parse(day.iso+"T02:00Z"),end=start+3600000;
    const q=[{result:"ac",submit:30,ac:32},{result:"ac",submit:49,ac:51}];
    const bank=h.bank(b);
    assert.equal(bank.length,total-2);
    for(const [,text,choices,key,reason] of bank){
      assert.ok(text&&reason&&Number.isInteger(key)&&choices[key]);
      assert.equal(new Set(choices).size,4);
    }
    const answers=bank.map(row=>row[3]);
    const r={...b,start,end,level:0,novelty:"new",cause:"none",q,review:5,scan:3,order:"2 → 1",checked:true,
      explained:true,reviewed:end+60000,pivot:1,fix:"fixture review",proof:"fixture",answers,answeredAt:end-1};
    const key=start+"-"+b.id,wrap=x=>({runs:{[key]:x}});
    for(let n=0;n<=bank.length;n++){
      const v=h.normalize(wrap({...r,answers:answers.slice(0,n)})).runs[key];
      const g=h.grade(v);
      assert.deepEqual([g.total,g.correct,g.need,h.qualifies(v)],[total,n+2,need,n+2>=need]);
      assert.equal(g.missed.reduce((s,p)=>s+p[1],0),bank.length-n);
    }
    const confirmed=h.normalize(wrap({...r,noSamples:true})).runs[key];
    assert.equal(h.unassisted(confirmed),true);
    assert.equal(h.unassisted(h.merge({},wrap(confirmed)).runs[key]),true);
    assert.equal(h.unassisted(h.normalize(wrap(r)).runs[key]),false,"empty timestamps alone prove nothing");
    const withSample=h.normalize(wrap({...r,noSamples:true,q:[{...q[0],sample:10},q[1]]})).runs[key];
    assert.equal(h.unassisted(withSample),false);
    assert.equal(h.unassisted({...confirmed,level:1}),false);
    assert.equal(h.unassisted({...confirmed,novelty:"repeat"}),false);
    const first=h.normalize(wrap(r)),late=h.normalize(wrap({...r,answeredAt:end})).runs[key];
    assert.equal(h.grade(late).right,0,"hết giờ không nhận đáp án mới");
    assert.equal(h.grade({...r,q:[q[0],{result:"local"}]}).code,1);
    const skipped={...r,q:[{result:"open"},{result:"open"}]};
    assert.equal(h.grade(skipped).over,true,"tỷ lệ đúng được báo riêng");
    assert.equal(h.qualifies(skipped),false,"không cho MCQ bù mất dấu hiệu coding");
    assert.equal(h.grade({...r,q:[q[0],{result:"ac",submit:59,ac:61}]}).code,1);
    for(const patch of [{order:"1,1"},{order:"3"},{order:"1"},{review:60},{impl:46,debug:9},
      {q:[q[0],{result:"wrong",submit:61}]},{end:start+52*60000},{level:1},{novelty:"seen"}]){
      assert.equal(h.qualifies({...r,...patch}),false,JSON.stringify(patch));
      assert.equal(h.completesTask({...r,...patch}),false);
    }
    const draft={...b,start,answeredAt:start+1,answers:answers.slice(0,2)};
    const newer={...draft,answeredAt:start+10,answers:answers.slice(0,4)};
    for(const [x,y] of [[newer,draft],[draft,newer]]){
      assert.deepEqual(J(h.merge(wrap(x),wrap(y))),J(h.normalize(wrap(newer))));
      assert.deepEqual(J(h.merge(first,wrap(y))),J(first));
    }
    const old={...r,paper:undefined,q:h.questions(b.kind,b.id).map(()=>q[0])};
    assert.equal(h.normalize(wrap(old)).runs[key].q.length,old.q.length,"không sửa mẫu số của lượt cũ");
    for(const [x,y] of [[draft,old],[old,draft]]){
      const merged=h.merge(wrap(x),wrap(y)).runs[key];
      assert.equal(merged.end,old.end,"không mất lượt đã chốt trên máy cũ");
      assert.deepEqual(J(merged.q),J(h.normalize(wrap(old)).runs[key].q));
      if(old.q.length===2){
        assert.equal(merged.paper,b.paper);
        assert.equal(h.qualifies(merged),false,"không lấy hai câu code làm cả đề");
      }
    }
    if(b.paper==="B25"){
      assert.equal(h.retest("reviewB",[r]),6);
      assert.equal(h.questions("reviewB","",false,6)[0],"maximizing-xor");
      assert.equal(h.retest("reviewB",[{...r,alt:true}]),4);
    }
  }
});

test("Chạy cả 13 ngày với và không có giờ tùy chọn, tải lại sau từng phiên và giữ kết quả cục bộ riêng",()=>{
  for(const full of [false,true]){
    let saved, minutes=0;
    const seen=new Set(), questions=new Set(), recall=new Set();
    for(let d=13;d<=25;d++){
      const iso="2026-12-"+d,a=loadNv(iso,{mode:"nvidia",fixture:false}),h=a.HrSprint;
      if(saved){a.data=a.normalize(saved);a.buildRoll();}
      const slots=a.getPlan()[iso].blocks.length;
      for(let j=0;j<slots;j++){
        const b=a.getPlan()[iso].blocks[j];
        if(!full&&h.isExtra(b))continue;
        assert.ok(b.id&&!seen.has(b.id),iso+" "+b.id);
        seen.add(b.id);minutes+=b.size;
        const pair=h.retest(b.kind,h.rows(a.data)),list=h.coding({...b,pair});
        if(h.follows[b.kind])assert.equal(pair,0);
        for(const name of list){assert.ok(!questions.has(name),name);questions.add(name);}
        const start=Date.parse(iso+"T00:00+07:00")+(b.from+(b.planVersion===3?[0,25,10,0][b.slot]:pair==null?0:20))*60000;
        const end=start+h.limit(b)*60000;
        const r={...b,pair,start,end,reviewed:end+1,proof:"offline",fix:"test only",cause:"none",level:0,novelty:"new",
          q:Array.from({length:list.length||1},()=>({result:"local"}))};
        const key=start+"-"+b.id;
        a.data.hrSprint=h.merge(a.data.hrSprint,{runs:{[key]:r}});
        a.buildRoll();
        const closed=a.getPlan()[iso].blocks[j].run;
        assert.equal(closed.reviewed,end+1);
        if(!h.isExtra(b))for(const card of a.HrReading.forBlock(closed)){
          assert.ok(!recall.has(card.id),card.id+" assigned twice");
          recall.add(card.id);
        }
        if(list.length)assert.equal(h.solved(r),0);
      }
      assert.equal(h.remaining(a.getPlan()[iso],a.data).core,0);
      saved=J(a.data);
      assert.equal(h.stats(saved).eligible,false);
    }
    assert.deepEqual([...recall].sort(),Array.from(loadNv("2026-12-13").HrReading.cards,c=>c.id).sort());
    assert.deepEqual([seen.size,minutes,questions.size],full?[51,2280,45]:[47,2100,41]);
  }
});

test("Mỗi task NVIDIA có lịch riêng và bảo toàn proof khi kiểm tra trên dữ liệu tách biệt",()=>{
  const a=loadNv("2026-12-13",{mode:"nvidia",fixture:false}), dates=a.plannedDates(), empty=J(a.data);
  const tasks=[...a.NV_TASKS,...a.OA_DRILLS];
  for(const t of tasks){
    assert.ok((dates[t.id]||/^oa-6[2-9]$/.test(t.id)&&!dates[t.id])&&t.dod&&t.t,t.id);
    const only=J(empty);
    only.done[t.id]=1;only.proof[t.id]={reason:"isolated test "+t.id,at:dates[t.id],q:[]};only.at[t.id]=dates[t.id];
    const saved=a.normalize(only);
    assert.deepEqual(Object.keys(saved.done),[t.id]);
    assert.equal(saved.proof[t.id].reason,only.proof[t.id].reason);
    assert.equal(saved.at[t.id],dates[t.id]);
  }
  assert.deepEqual(J(a.data),empty);
});

test("One active NVIDIA Hardcore track survives old preferences without dropping prior history", () => {
  const pc=loadNv("2026-12-13",{mode:"nab",intensity:"hardcore",fixture:false});
  const mobile=loadNv("2026-12-13",{mode:"nvidia",intensity:"hardcore",at:"2026-12-13T10:00:00Z",fixture:false});
  const a=pc.data,b=mobile.data;
  a.done["w04-lambda"]=1;
  a.proof["w04-lambda"]={url:"https://example.org",q:[]};
  const applied=pc.DeviceSync.profile(a);
  assert.equal(applied.mode,"nvidia");
  assert.equal(applied.intensity,"hardcore");
  assert.equal(applied.done["w04-lambda"],1);
  assert.equal(pc.hcFrom(),mobile.hcFrom());
  pc.buildPlan();pc.buildRoll();
  const day=Date.UTC(2026,11,13);
  const code=pc.DeviceSync.fingerprint(pc.buildDay(day));
  assert.equal(code,mobile.DeviceSync.fingerprint(mobile.buildDay(day)));
  const reversed=J(mobile.buildDay(day));reversed.blocks.reverse();
  assert.notEqual(code,pc.DeviceSync.fingerprint(reversed));
  assert.doesNotMatch(HTML,/modeBtn|intensityBtn|data-act="set-intensity"/);
  b.mode="nab";b.modeAt="2027-01-03T12:30:00Z";b.intensity="chuan";b.intensityAt=b.modeAt;
  const merged=pc.mergeDeviceProgress(b,a);
  assert.equal(merged.mode,"nvidia");assert.equal(merged.intensity,"hardcore");
  assert.equal(merged.proof["w04-lambda"].url,"https://example.org");
  const graph=pc.mergeDeviceProgress({schemaVersion:1,current:"java",nodes:{java:{note:"legacy"}}},merged);
  assert.equal(graph.skillGraph.nodes.java.note,"legacy");
  assert.equal(graph.done["w04-lambda"],1);
});

test("Schedule reversals and simultaneous entries converge in either merge order",()=>{
  const app=load("2026-12-13",false);
  const a=app.emptyData(),b=app.emptyData(),date="2026-12-14";
  const event=(n,type,entityId,details={})=>({id:"e"+n,type,entityId,details,at:"2026-12-13T09:00:0"+n+"Z"});
  a.off[date]=1;a.cut=["oa-32"];
  a.activity=[event(1,"schedule.day-off",date,{toSunday:true}),event(2,"schedule.optional-cut","optional-tasks",{taskIds:a.cut})];
  b.activity=[event(5,"schedule.off-cleared","2026-12-16"),event(4,"schedule.optional-restored","optional-tasks"),
    event(3,"schedule.day-on",date),event(6,"planner.remove","obsolete")];
  const entry=id=>({id,taskId:"task-"+id,time:"17:30",date,createdAt:""});
  a.planner.entries=[entry("obsolete"),entry("b")];b.planner.entries=[entry("a")];
  const ab=J(app.mergeData(a,b)),ba=J(app.mergeData(b,a));
  assert.deepEqual(ab,ba);assert.deepEqual(ab.off,{"2026-12-15":1});assert.deepEqual(ab.cut,[]);
  assert.deepEqual(ab.planner.entries.map(e=>e.id),["a","b"]);
  assert.deepEqual(J(app.mergeData(ab,a)),ab);
});

test("Cloud CAS retries a competing write and a local edit in flight, then stops writing",async()=>{
  const app=load("2026-12-13",false);
  const {reconcile,profile}=app.DeviceSync;
  let state=profile(app.emptyData()),writes=0,row=null;
  state.notes.local="pc";
  const local={read:()=>J(state),merge:app.mergeDeviceProgress,commit:async value=>{state=J(value);}};
  const remote={get:async()=>J(row),put:async(previous,progress)=>{
    writes++;
    if(writes===1){
      const other=profile(app.emptyData());other.notes.mobile="phone";
      row={progress:other,updated_at:"1"};return false;
    }
    if(writes===2)state.notes.late="offline";
    assert.equal(row.updated_at,previous.updated_at);
    row={progress:J(progress),updated_at:String(writes)};return true;
  }};
  await reconcile(remote,local);
  assert.deepEqual(state.notes,{local:"pc",mobile:"phone",late:"offline"});
  assert.deepEqual(state,row.progress);assert.equal(writes,3);
  await reconcile(remote,local);assert.equal(writes,3);
  const before=J(state);
  row={progress:{schemaVersion:3,nodes:{}}};
  await assert.rejects(reconcile(remote,local),/Chưa hỗ trợ/);
  assert.deepEqual(before,state);assert.equal(writes,3);
  let conflicts=0;
  await assert.rejects(reconcile({get:async()=>null,put:async()=>{conflicts++;return false;}},local),/đồng thời/);
  assert.equal(conflicts,4);assert.deepEqual(before,state);
});

test("Same merged progress yields the same task order across the sprint and through March",()=>{
  const pc=loadNv("2026-12-13",{mode:"nab",intensity:"chuan"});
  const phone=loadNv("2026-12-13",{mode:"nvidia",intensity:"hardcore",at:"2026-12-13T03:00:00Z",fixture:false});
  const onPc=J(pc.data),onPhone=J(phone.data);
  onPhone.done["oa-32"]=1;onPhone.at["oa-32"]="2026-12-13";
  onPc.off["2026-12-22"]=1;
  pc.data=pc.mergeDeviceProgress(onPhone,onPc);
  phone.data=phone.mergeDeviceProgress(onPc,onPhone);
  for(const app of [pc,phone]){app.buildPlan();app.buildRoll();}
  for(let day=Date.UTC(2026,11,13);day<=Date.UTC(2027,2,31);day+=pc.DAY){
    const left=pc.buildDay(day),right=phone.buildDay(day);
    assert.ok(left&&right,pc.isoOf(day));
    const ids=d=>Array.from(d.blocks,b=>[b.s,b.e,...b.items.map(x=>x.id)]);
    assert.deepEqual(ids(left),ids(right),left.iso);
    assert.equal(pc.DeviceSync.fingerprint(left),phone.DeviceSync.fingerprint(right),left.iso);
  }
});

test("Eleven short practices reveal no answer before a choice and never mark task completion",()=>{
  const app=loadNv("2026-12-14",{mode:"nvidia",intensity:"hardcore",fixture:false});
  const mod=app.HrPractice,before=J(app.data);
  assert.equal(Object.keys(mod.drills).length,11);
  for(const [,mins,question,options,correct,why,proof] of Object.values(mod.drills)){
    assert.ok(mins<=4&&mins>0&&question&&why&&proof&&options[correct]);
    assert.equal(new Set(options).size,3);
  }
  for(const iso of ["2026-12-13","2026-12-14","2026-12-25"]){
    for(const status of ["rest","taper","after","upcoming"])assert.equal(mod.forDay({iso,status}),"");
    assert.match(mod.forDay({iso,status:"active"}),/data-choice/);
  }
  assert.doesNotMatch(mod.forDay({iso:"2026-12-14",status:"active"}),/Bỏ 8 ngay/);
  for(const id of ["nv-run-store","nv-run-compare","nv-run-demo"])assert.match(mod.forProject(id),/data-mini/);
  assert.deepEqual(J(app.data),before);
});


test("C++ cutover retires pending Python-only drills while preserving historical proof",()=>{
  const a=loadNv("2026-12-14",{mode:"nvidia",fixture:false});
  const dates=a.plannedDates();
  for(let n=62;n<=69;n++){const id="oa-"+n;assert.equal(dates[id],undefined,id);assert.ok(a.OA_DRILLS.some(t=>t.id===id));}
  a.data.done["oa-62"]=1;a.data.at["oa-62"]="2026-12-13";a.data.proof["oa-62"]={reason:"Original Python",at:"2026-12-13",q:[]};
  const restored=a.normalize(J(a.data));assert.equal(restored.done["oa-62"],1);assert.equal(restored.proof["oa-62"].reason,"Original Python");
});

test("MiniPay crosswalk covers every original group, task and algorithm exactly once",()=>{
  const app=load("2026-12-28",false);
  const audit=fs.readFileSync(new URL("../docs/minipay-payai.md",import.meta.url),"utf8");
  const groups=app.FLEX_WEEKS.map(n=>app.WEEKS[n]||app.BUF);
  const ids=groups.flatMap(g=>g.be.map(t=>t.id));
  assert.equal(ids.length,142);
  for(const group of groups){
    assert.ok(audit.includes(group.goal));
    for(const text of [...group.en,group.mock].filter(Boolean))assert.ok(audit.includes(text),text);
  }
  const expected=[...ids,...app.LC.map(([n])=>"lc-"+n),...app.COD.map(([n])=>"cod-"+n)];
  const actual=Array.from(audit.matchAll(/^\| `([\w-]+)` \|/gm),m=>m[1]);
  assert.deepEqual(actual,expected);
});
