import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateCanaryRunStatusSchema, type StateCanaryRunStatus } from "./state-canary-run-status.js";
import {
  stateReasonCodeCanaryRunStatusSchema,
  type StateReasonCodeCanaryRunStatus,
} from "./state-reason-code-canary-run-status.js";
import { testResultSchema, type TestResult } from "./test-result.js";

export type CanaryRunStatus = {
  /** The current state of the run. */
  state?: StateCanaryRunStatus;
  /** If run of the canary failed, this field contains the reason for the error. */
  stateReason?: string;
  /**
   * If this value is CANARY_FAILURE, either the canary script failed or Synthetics ran into a fatal
   * error when running the canary. For example, a canary timeout misconfiguration setting can cause
   * the canary to timeout before Synthetics can evaluate its status. If this value is
   * EXECUTION_FAILURE, a non-critical failure occurred such as failing to save generated debug
   * artifacts (for example, screenshots or har files). If both types of failures occurred, the
   * CANARY_FAILURE takes precedence. To understand the exact error, use the StateReason API.
   */
  stateReasonCode?: StateReasonCodeCanaryRunStatus;
  /**
   * Specifies the status of canary script for this run. When Synthetics tries to determine the
   * status but fails, the result is marked as UNKNOWN. For the overall status of canary run, see
   * State.
   */
  testResult?: TestResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRunStatusSchema: Schema<CanaryRunStatus> = s.object<CanaryRunStatus>(
  {
    state: s.optional(s.lazy(() => stateCanaryRunStatusSchema)),
    stateReason: s.optional(s.string()),
    stateReasonCode: s.optional(s.lazy(() => stateReasonCodeCanaryRunStatusSchema)),
    testResult: s.optional(s.lazy(() => testResultSchema)),
    _keysMap: {
      state: "State",
      stateReason: "StateReason",
      stateReasonCode: "StateReasonCode",
      testResult: "TestResult",
    },
  },
  { additionalProperties: s.json() },
);
