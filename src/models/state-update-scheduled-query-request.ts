import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated state of the scheduled query. */
export const StateUpdateScheduledQueryRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateUpdateScheduledQueryRequest =
  | (typeof StateUpdateScheduledQueryRequest)[keyof typeof StateUpdateScheduledQueryRequest]
  | (string & {});

export const stateUpdateScheduledQueryRequestSchema: EnumSchema<StateUpdateScheduledQueryRequest> =
  s.enumOf<StateUpdateScheduledQueryRequest>(StateUpdateScheduledQueryRequest);
