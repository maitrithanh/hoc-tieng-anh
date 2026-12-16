import assert from "node:assert/strict";
import test from "node:test";
import { STAGES, STEPS, firstStepOf, nextStep, stageIndex, stepIndex, stepsOf } from "../lib/lesson-flow.ts";

test("mọi bước thuộc một giai đoạn có thật và các giai đoạn đi theo thứ tự", () => {
  const keys = STAGES.map((stage) => stage.key) as string[];
  assert.ok(STEPS.every((step) => keys.includes(step.stage)));
  const order = STEPS.map((step) => keys.indexOf(step.stage));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test("học → luyện tập → kiểm tra → kết quả", () => {
  assert.equal(stageIndex("grammar"), 0);
  assert.equal(stageIndex("vocab"), 0);
  assert.equal(stageIndex("write"), 1);
  assert.equal(stageIndex("test"), 2);
  assert.equal(stageIndex("result"), 3);
});

test("bước kế tiếp đi hết một lượt rồi dừng ở Kết quả", () => {
  const walked = ["grammar"];
  while (nextStep(walked.at(-1) as never)) walked.push(nextStep(walked.at(-1) as never)!);
  assert.deepEqual(walked, STEPS.map((step) => step.key));
  assert.equal(nextStep("result"), undefined);
});

test("bước đầu của từng giai đoạn", () => {
  assert.equal(firstStepOf("learn"), "grammar");
  assert.equal(firstStepOf("practice"), "listen");
  assert.deepEqual(stepsOf("practice").map((step) => step.key), ["listen", "speak", "read", "write"]);
  assert.equal(stepIndex("test"), 6);
});
