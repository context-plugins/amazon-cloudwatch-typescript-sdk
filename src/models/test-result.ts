import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the status of canary script for this run. When Synthetics tries to determine the status
 * but fails, the result is marked as UNKNOWN. For the overall status of canary run, see State.
 */
export const TestResult = {
  Passed: "PASSED",
  Failed: "FAILED",
  Unknown: "UNKNOWN",
} as const;
export type TestResult = (typeof TestResult)[keyof typeof TestResult] | (string & {});

export const testResultSchema: EnumSchema<TestResult> = s.enumOf<TestResult>(TestResult);
