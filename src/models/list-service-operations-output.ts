import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceOperationSchema, type ServiceOperation } from "./service-operation.js";

export type ListServiceOperationsOutput = {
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
  /** An array of structures that each contain information about one operation of this service. */
  serviceOperations: ServiceOperation[];
  /** Include this value in your next use of this API to get next set of service operations. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceOperationsOutputSchema: Schema<ListServiceOperationsOutput> =
  s.object<ListServiceOperationsOutput>(
    {
      startTime: s.string(),
      endTime: s.string(),
      serviceOperations: s.array(s.lazy(() => serviceOperationSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        serviceOperations: "ServiceOperations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
