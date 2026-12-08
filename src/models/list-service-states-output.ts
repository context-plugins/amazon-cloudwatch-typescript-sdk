import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceStateSchema, type ServiceState } from "./service-state.js";

export type ListServiceStatesOutput = {
  /**
   * The start of the time period that the returned information applies to. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example, 1698778057.
   */
  startTime: string;
  /**
   * The end of the time period that the returned information applies to. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example, 1698778057.
   */
  endTime: string;
  /**
   * An array of structures, where each structure contains information about the state of one
   * service, including its latest change events such as deployments.
   */
  serviceStates: ServiceState[];
  /** Include this value in your next use of this API to get the next set of service states. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceStatesOutputSchema: Schema<ListServiceStatesOutput> =
  s.object<ListServiceStatesOutput>(
    {
      startTime: s.string(),
      endTime: s.string(),
      serviceStates: s.array(s.lazy(() => serviceStateSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        serviceStates: "ServiceStates",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
