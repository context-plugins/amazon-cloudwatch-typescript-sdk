import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSummarySchema, type ServiceSummary } from "./service-summary.js";

export type ListServicesOutput = {
  /**
   * The start of the time period that the returned information applies to. When used in a raw HTTP
   * Query API, it is formatted as be epoch time in seconds. For example: 1698778057 This displays
   * the time that Application Signals used for the request. It might not match your request
   * exactly, because it was rounded to the nearest hour.
   */
  startTime: string;
  /**
   * The end of the time period that the returned information applies to. When used in a raw HTTP
   * Query API, it is formatted as be epoch time in seconds. For example: 1698778057 This displays
   * the time that Application Signals used for the request. It might not match your request
   * exactly, because it was rounded to the nearest hour.
   */
  endTime: string;
  /**
   * An array of structures, where each structure contains some information about a service. To get
   * complete information about a service, use GetService.
   */
  serviceSummaries: ServiceSummary[];
  /** Include this value in your next use of this API to get next set of services. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesOutputSchema: Schema<ListServicesOutput> = s.object<ListServicesOutput>(
  {
    startTime: s.string(),
    endTime: s.string(),
    serviceSummaries: s.array(s.lazy(() => serviceSummarySchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
      serviceSummaries: "ServiceSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
