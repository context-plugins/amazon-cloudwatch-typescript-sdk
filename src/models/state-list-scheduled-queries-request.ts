import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filter scheduled queries by state. Valid values are ENABLED and DISABLED. If not specified, all
 * scheduled queries are returned.
 */
export const StateListScheduledQueriesRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateListScheduledQueriesRequest =
  | (typeof StateListScheduledQueriesRequest)[keyof typeof StateListScheduledQueriesRequest]
  | (string & {});

export const stateListScheduledQueriesRequestSchema: EnumSchema<StateListScheduledQueriesRequest> =
  s.enumOf<StateListScheduledQueriesRequest>(StateListScheduledQueriesRequest);
