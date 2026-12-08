import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceDependentSchema, type ServiceDependent } from "./service-dependent.js";

export type ListServiceDependentsOutput = {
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
   * An array, where each object in the array contains information about one of the dependents of
   * this service.
   */
  serviceDependents: ServiceDependent[];
  /** Include this value in your next use of this API to get next set of service dependents. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceDependentsOutputSchema: Schema<ListServiceDependentsOutput> =
  s.object<ListServiceDependentsOutput>(
    {
      startTime: s.string(),
      endTime: s.string(),
      serviceDependents: s.array(s.lazy(() => serviceDependentSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        serviceDependents: "ServiceDependents",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
