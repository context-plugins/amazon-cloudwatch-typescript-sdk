import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The initial state of the scheduled query. Valid values are ENABLED and DISABLED. Default is
 * ENABLED.
 */
export const StateAmazonCloudWatchScheduledQueryApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAmazonCloudWatchScheduledQueryApi =
  | (typeof StateAmazonCloudWatchScheduledQueryApi)[keyof typeof StateAmazonCloudWatchScheduledQueryApi]
  | (string & {});

export const stateAmazonCloudWatchScheduledQueryApiSchema: EnumSchema<StateAmazonCloudWatchScheduledQueryApi> =
  s.enumOf<StateAmazonCloudWatchScheduledQueryApi>(StateAmazonCloudWatchScheduledQueryApi);
