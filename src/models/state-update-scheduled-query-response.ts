import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the updated scheduled query. */
export const StateUpdateScheduledQueryResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateUpdateScheduledQueryResponse =
  | (typeof StateUpdateScheduledQueryResponse)[keyof typeof StateUpdateScheduledQueryResponse]
  | (string & {});

export const stateUpdateScheduledQueryResponseSchema: EnumSchema<StateUpdateScheduledQueryResponse> =
  s.enumOf<StateUpdateScheduledQueryResponse>(StateUpdateScheduledQueryResponse);
