import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionFilterSchema, type SubscriptionFilter } from "./subscription-filter.js";

export type DescribeSubscriptionFiltersResponse = {
  /** The subscription filters. */
  subscriptionFilters?: SubscriptionFilter[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSubscriptionFiltersResponseSchema: Schema<DescribeSubscriptionFiltersResponse> =
  s.object<DescribeSubscriptionFiltersResponse>(
    {
      subscriptionFilters: s.optional(s.array(s.lazy(() => subscriptionFilterSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
