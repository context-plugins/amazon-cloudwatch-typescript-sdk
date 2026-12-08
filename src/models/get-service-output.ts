import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSchema, type Service } from "./service.js";

export type GetServiceOutput = {
  service: Service;
  /**
   * The start time of the data included in the response. In a raw HTTP Query API, it is formatted
   * as be epoch time in seconds. For example: 1698778057. This displays the time that Application
   * Signals used for the request. It might not match your request exactly, because it was rounded
   * to the nearest hour.
   */
  startTime: string;
  /**
   * The end time of the data included in the response. In a raw HTTP Query API, it is formatted as
   * be epoch time in seconds. For example: 1698778057. This displays the time that Application
   * Signals used for the request. It might not match your request exactly, because it was rounded
   * to the nearest hour.
   */
  endTime: string;
  /**
   * An array of string-to-string maps that each contain information about one log group associated
   * with this service. Each string-to-string map includes the following fields: "Type":
   * "AWS::Resource" "ResourceType": "AWS::Logs::LogGroup" "Identifier": "name-of-log-group"
   */
  logGroupReferences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceOutputSchema: Schema<GetServiceOutput> = s.object<GetServiceOutput>(
  {
    service: serviceSchema,
    startTime: s.string(),
    endTime: s.string(),
    logGroupReferences: s.optional(s.array(s.string())),
    _keysMap: {
      service: "Service",
      startTime: "StartTime",
      endTime: "EndTime",
      logGroupReferences: "LogGroupReferences",
    },
  },
  { additionalProperties: s.json() },
);
