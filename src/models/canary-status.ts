import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateReasonCodeSchema, type StateReasonCode } from "./state-reason-code.js";
import { stateSchema, type State } from "./state.js";

export type CanaryStatus = {
  /** The current state of the canary. */
  state?: State;
  /** If the canary creation or update failed, this field provides details on the failure. */
  stateReason?: string;
  /** If the canary creation or update failed, this field displays the reason code. */
  stateReasonCode?: StateReasonCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryStatusSchema: Schema<CanaryStatus> = s.object<CanaryStatus>(
  {
    state: s.optional(s.lazy(() => stateSchema)),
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
