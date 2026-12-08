import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSubscriptionFilterRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The name of the subscription filter. */
  filterName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubscriptionFilterRequestSchema: Schema<DeleteSubscriptionFilterRequest> =
  s.object<DeleteSubscriptionFilterRequest>(
    {
      logGroupName: s.string(),
      filterName: s.string(),
    },
    { additionalProperties: s.json() },
  );
