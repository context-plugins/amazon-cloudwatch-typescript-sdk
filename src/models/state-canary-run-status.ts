import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the run. */
export const StateCanaryRunStatus = {
  Running: "RUNNING",
  Passed: "PASSED",
  Failed: "FAILED",
} as const;
export type StateCanaryRunStatus =
  | (typeof StateCanaryRunStatus)[keyof typeof StateCanaryRunStatus]
  | (string & {});

export const stateCanaryRunStatusSchema: EnumSchema<StateCanaryRunStatus> =
  s.enumOf<StateCanaryRunStatus>(StateCanaryRunStatus);
