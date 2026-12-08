import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateCanaryStatusSchema, type StateCanaryStatus } from "./state-canary-status.js";
import { stateReasonCodeSchema, type StateReasonCode } from "./state-reason-code.js";

export type CanaryStatusAmazonCloudWatchOperationsApi = {
  /** The current state of the canary. */
  state?: StateCanaryStatus;
  /** If the canary creation or update failed, this field provides details on the failure. */
  stateReason?: string;
  /** If the canary creation or update failed, this field displays the reason code. */
  stateReasonCode?: StateReasonCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryStatusAmazonCloudWatchOperationsApiSchema: Schema<CanaryStatusAmazonCloudWatchOperationsApi> =
  s.object<CanaryStatusAmazonCloudWatchOperationsApi>(
    {
      state: s.optional(s.lazy(() => stateCanaryStatusSchema)),
      stateReason: s.optional(s.string()),
      stateReasonCode: s.optional(s.lazy(() => stateReasonCodeSchema)),
      _keysMap: {
        state: "State",
        stateReason: "StateReason",
        stateReasonCode: "StateReasonCode",
      },
    },
    { additionalProperties: s.json() },
  );
