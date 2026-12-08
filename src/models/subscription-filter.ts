import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionSchema, type Distribution } from "./distribution.js";

export type SubscriptionFilter = {
  /** The name of the subscription filter. */
  filterName?: string;
  /** The name of the log group. */
  logGroupName?: string;
  filterPattern?: string;
  /** The Amazon Resource Name (ARN) of the destination. */
  destinationArn?: string;
  roleArn?: string;
  distribution?: Distribution;
  /**
   * This parameter is valid only for log groups that have an active log transformer. For more
   * information about log transformers, see PutTransformer. If this value is true, the subscription
   * filter is applied on the transformed version of the log events instead of the original ingested
   * log events.
   */
  applyOnTransformedLogs?: boolean;
  /**
   * The creation time of the subscription filter, expressed as the number of milliseconds after Jan
   * 1, 1970 00:00:00 UTC.
   */
  creationTime?: number;
  /**
   * The filter expression that specifies which log events are processed by this subscription filter
   * based on system fields. Returns the fieldSelectionCriteria value if it was specified when the
   * subscription filter was created.
   */
  fieldSelectionCriteria?: string;
  /**
   * The list of system fields that are included in the log events sent to the subscription
   * destination. Returns the emitSystemFields value if it was specified when the subscription
   * filter was created.
   */
  emitSystemFields?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionFilterSchema: Schema<SubscriptionFilter> = s.object<SubscriptionFilter>(
  {
    filterName: s.optional(s.string()),
    logGroupName: s.optional(s.string()),
    filterPattern: s.optional(s.string()),
    destinationArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    distribution: s.optional(s.lazy(() => distributionSchema)),
    applyOnTransformedLogs: s.optional(s.boolean()),
    creationTime: s.optional(s.int()),
    fieldSelectionCriteria: s.optional(s.string()),
    emitSystemFields: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
