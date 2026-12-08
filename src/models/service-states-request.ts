import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeFilterSchema, type AttributeFilter } from "./attribute-filter.js";

export type ServiceStatesRequest = {
  /**
   * The start of the time period to retrieve service state information for. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example, 1698778057.
   */
  startTime: string;
  /**
   * The end of the time period to retrieve service state information for. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example, 1698778057.
   */
  endTime: string;
  /**
   * The maximum number of service states to return in one operation. If you omit this parameter,
   * the default of 20 is used.
   */
  maxResults?: number;
  /**
   * Include this value, if it was returned by the previous operation, to get the next set of
   * service states.
   */
  nextToken?: string;
  /**
   * If you are using this operation in a monitoring account, specify true to include service states
   * from source accounts in the returned data.
   */
  includeLinkedAccounts?: boolean;
  /**
   * The Amazon Web Services account ID to filter service states by. Use this to limit results to
   * services from a specific account.
   */
  awsAccountId?: string;
  /**
   * A list of attribute filters to narrow down the services. You can filter by platform,
   * environment, or other service attributes.
   */
  attributeFilters?: AttributeFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceStatesRequestSchema: Schema<ServiceStatesRequest> = s.object<ServiceStatesRequest>(
  {
    startTime: s.string(),
    endTime: s.string(),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    includeLinkedAccounts: s.optional(s.boolean()),
    awsAccountId: s.optional(s.string()),
    attributeFilters: s.optional(s.array(s.lazy(() => attributeFilterSchema))),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      includeLinkedAccounts: "IncludeLinkedAccounts",
      awsAccountId: "AwsAccountId",
      attributeFilters: "AttributeFilters",
    },
  },
  { additionalProperties: s.json() },
);
