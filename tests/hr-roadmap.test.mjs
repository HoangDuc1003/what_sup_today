import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const J = value => JSON.parse(JSON.stringify(value));
const context = vm.createContext({});
const source = ["hr-papers.js", "hr-sprint.js", "hr-roadmap.js"]
  .map(name => fs.readFileSync(new URL("../" + name, import.meta.url), "utf8")).join("\n");
vm.runInContext(source + "\nglobalThis.subject = {H: HrSprint, R: HrRoadmap};", context);
const {H, R} = context.subject;
const empty = () => ({mode: "nvidia", done: {}, at: {}, off: {}, cut: [], hrSprint: {}});
const planFor = (today, data, oaDate = null) => H.plan(today, data, () => true, oaDate);
const modelFor = (today, data = empty(), oaDate = null) =>
  R.build({today, data, plan: planFor(today, data, oaDate), oaDate});
const day = (model, iso) => model.days.find(row => row.iso === iso);
function freeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}
function runFor(block, patch = {}) {
  const start = Date.parse(block.iso + "T00:00:00+07:00") + block.from * 60000;
  return {
    id: block.id, iso: block.iso, kind: block.kind, slot: block.slot,
    planVersion: block.planVersion, paper: block.paper, start,
    end: start + H.budget(block.kind, block.planVersion) * 60000,
    novelty: "new", level: 0, cause: "none", proof: "isolated-test-original.cpp",
    q: Array.from({length: H.coding(block).length || 1}, () => ({result: "local"})),
    ...patch
  };
}
function saveRuns(data, runs) {
  data.hrSprint = H.normalize({runs: Object.fromEntries(runs.map(r => [r.start + "-" + r.id, r]))});
}

test("Roadmap derives 34 core hours and four optional hours without inventing achievement", () => {
  const model = modelFor("2026-12-13");
  assert.equal(model.days.length, 13);
  assert.deepEqual(J(model.baseline), {core: 2040, extra: 240});
  assert.deepEqual(J(model.remaining), {core: 2040, extra: 240});
  assert.equal(model.recorded, 0);
  assert.equal(model.independentMocks, 0);
  assert.equal(model.guidance.cause, "");
  assert.equal(model.guidance.topic, "");
  assert.equal(model.next.id, "oa-26");
  const blocks = model.days.flatMap(row => row.blocks);
  assert.equal(blocks.filter(b => !b.extra).length, 47);
  assert.equal(blocks.filter(b => b.extra).length, 4);
  assert.deepEqual(J(model.days.filter(d => d.baseline.extra).map(d => d.iso)),
    ["2026-12-16", "2026-12-18", "2026-12-20", "2026-12-22"]);
  assert.deepEqual(J(day(model, "2026-12-25").baseline), {core: 120, extra: 0});
});

test("Remaining workload excludes elapsed and rest days while retaining the reference budget", () => {
  const data = empty();
  data.off["2026-12-20"] = 1;
  const model = modelFor("2026-12-18", data);
  assert.deepEqual(J(model.baseline), {core: 2040, extra: 240});
  assert.deepEqual(J(model.remaining), {core: 1080, extra: 120});
  for (const row of model.days.filter(d => d.iso < "2026-12-18")) {
    assert.equal(row.status, "past");
    assert.equal(row.blocks.length, 0, "no synthetic past attempts or make-up work");
    assert.deepEqual(J(row.remaining), {core: 0, extra: 0});
  }
  const rest = day(model, "2026-12-20");
  assert.equal(rest.status, "rest");
  assert.equal(rest.blocks.length, 0);
  assert.deepEqual(J(rest.remaining), {core: 0, extra: 0});
  assert.equal(day(model, "2026-12-18").status, "active");
  assert.equal(day(model, "2026-12-21").status, "upcoming");
});

test("A confirmed OA date suppresses mocks during taper and stops later sprint work", () => {
  const model = modelFor("2026-12-16", empty(), "2026-12-17");
  for (const iso of ["2026-12-16", "2026-12-17"]) {
    const row = day(model, iso);
    assert.equal(row.status, "taper");
    assert.equal(row.blocks.length, 0);
  }
  assert.equal(day(model, "2026-12-18").status, "after");
  assert.deepEqual(J(model.remaining), {core: 0, extra: 0});
  assert.equal(model.next, null);
  assert.equal(day(modelFor("2026-12-25"), "2026-12-25").status, "active",
    "25 December remains the sprint end when no exam date is confirmed");
});

test("Reading the roadmap leaves the frozen schedule, history and proof untouched", () => {
  const data = empty(), initial = planFor("2026-12-13", data);
  const run = runFor(initial["2026-12-13"].blocks[0], {cause: "edge", lost: 4});
  saveRuns(data, [run]);
  const plan = planFor("2026-12-14", data), before = J({data, plan});
  freeze(data); freeze(plan);
  const first = R.build({today: "2026-12-14", data, plan});
  const second = R.build({today: "2026-12-14", data, plan});
  assert.deepEqual(J(first), J(second));
  assert.deepEqual(J({data, plan}), before);
  assert.equal(day(first, run.iso).blocks[0].run.proof, run.proof);
  assert.equal(day(first, run.iso).blocks[0].status, "recorded");
});

test("Mixed timetable versions retain original language, slot, duration and first proof", () => {
  const data = empty(), initial = planFor("2026-12-13", data);
  const diagnostic = runFor(initial["2026-12-13"].blocks[0]);
  delete diagnostic.end;
  const start = Date.parse("2026-12-13T18:00:00+07:00");
  const legacy = {id: "nv-py-oa-toolkit", iso: "2026-12-13", kind: "py", slot: 2,
    start, end: start + 3600000, level: 0, novelty: "new", cause: "none",
    proof: "legacy-python-first.py", q: [{result: "local"}]};
  saveRuns(data, [diagnostic, legacy]);
  const model = modelFor("2026-12-13", data);
  const saved = day(model, legacy.iso).blocks.find(b => b.id === legacy.id);
  assert.deepEqual(J({kind: saved.kind, language: saved.language, size: saved.size,
    from: saved.from, planVersion: saved.planVersion, status: saved.status}),
    {kind: "py", language: "Python 3", size: 60, from: 1080, planVersion: 1, status: "recorded"});
  assert.equal(saved.run.proof, legacy.proof);
  assert.equal(day(model, legacy.iso).blocks.find(b => b.id === diagnostic.id).status, "active");
  assert.equal(model.recorded, 1);
});

test("An optional session remains optional after starting and remains available to resume", () => {
  const data = empty(), initial = planFor("2026-12-13", data);
  const optional = initial["2026-12-16"].blocks.find(H.isExtra);
  const active = runFor(optional);
  delete active.end;
  saveRuns(data, [active]);
  const model = modelFor("2026-12-16", data), row = day(model, optional.iso);
  assert.deepEqual(J(row.remaining), {core: 120, extra: 60});
  assert.equal(row.blocks.find(b => b.id === optional.id).extra, true);
  assert.equal(model.next.id, optional.id);
  assert.equal(model.next.run.start, active.start);
  assert.equal(model.recorded, 0);
});

test("Assisted or familiar mocks are not counted as independent measurements", () => {
  const data = empty(), initial = planFor("2026-12-13", data);
  const mocks = [15, 17, 19].map(d => initial["2026-12-" + d].blocks[0]);
  const records = mocks.map((b, i) => runFor(b, i === 0 ? {level: 1} : {novelty: i === 1 ? "repeat" : "seen"}));
  saveRuns(data, records);
  let model = modelFor("2026-12-19", data);
  assert.equal(model.recorded, 3);
  assert.equal(model.independentMocks, 0);
  assert.equal(model.guidance.cause, "");
  records[2] = runFor(mocks[2]);
  saveRuns(data, records);
  model = modelFor("2026-12-19", data);
  assert.equal(model.independentMocks, 1, "an independent attempt is counted even if local checks do not earn AC");
  assert.equal(H.stats(data).eligible, false, "the attempt count does not grant the readiness gate");
});

test("Imported results with impossible timing stay in history without driving the guidance", () => {
  const data = empty(), initial = planFor("2026-12-13", data);
  const invalid = runFor(initial["2026-12-15"].blocks[0], {cause: "clock", lost: 70, impl: 61});
  saveRuns(data, [invalid]);
  const model = modelFor("2026-12-15", data);
  assert.equal(model.recorded, 1, "reading the roadmap must not delete the original record");
  assert.equal(model.independentMocks, 0);
  assert.equal(model.guidance.cause, "");
  assert.equal(model.guidance.topic, "");
  assert.equal(day(model, invalid.iso).blocks.find(b => b.id === invalid.id).run.proof, invalid.proof);
});

test("Error recall uses actual attempts on days +1, +3, +7 and respects rest days", () => {
  const data = empty(), initial = planFor("2026-12-13", data);
  const run = runFor(initial["2026-12-13"].blocks[0], {cause: "edge", lost: 4});
  saveRuns(data, [run]);
  let model = modelFor("2026-12-14", data);
  assert.deepEqual(J(model.days.filter(d => d.recall.length).map(d => d.iso)),
    ["2026-12-14", "2026-12-16", "2026-12-20"]);
  data.off["2026-12-16"] = 1;
  model = modelFor("2026-12-14", data);
  assert.equal(day(model, "2026-12-16").recall.length, 0);
  assert.equal(day(model, "2026-12-17").recall.length, 0, "rest-day recall is not added as make-up debt");
  assert.equal(model.guidance.cause, "edge");
});

test("The preview does not expose unopened challenge names, URLs or answer keys", () => {
  const data = empty(), plan = planFor("2026-12-13", data);
  const model = R.build({today: "2026-12-13", data, plan});
  const serialized = JSON.stringify(model);
  assert.doesNotMatch(serialized, /hackerrank\.com\/challenges|correctAnswer|answerKey/);
  for (const block of Object.values(plan).flatMap(d => d.blocks)) {
    for (const slug of H.coding(block)) assert.equal(serialized.includes(slug), false, slug);
  }
  const nab = {...data, mode: "nab"};
  const hidden = R.build({today: "2026-12-13", data: nab, plan});
  assert.equal(hidden.days.length, 0);
  assert.equal(hidden.next, null);
  assert.deepEqual(J(hidden.remaining), {core: 0, extra: 0});
});
