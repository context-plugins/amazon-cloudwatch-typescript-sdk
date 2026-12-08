import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventsRequest = {
  /**
   * The entity for which to retrieve change events. This specifies the service, resource, or other
   * entity whose event history you want to examine. This is a string-to-string map. It can include
   * the following fields. Type designates the type of object this is. ResourceType specifies the
   * type of the resource. This field is used only when the value of the Type field is Resource or
   * AWS::Resource. Name specifies the name of the object. This is used only if the value of the
   * Type field is Service, RemoteService, or AWS::Service. Identifier identifies the resource
   * objects of this resource. This is used on
   */
  entity: Record<string, string>;
  /**
   * The start of the time period to retrieve change events for. When used in a raw HTTP Query API,
   * it is formatted as epoch time in seconds. For example: 1698778057
   */
  startTime: string;
  /**
   * The end of the time period to retrieve change events for. When used in a raw HTTP Query API, it
   * is formatted as epoch time in seconds. For example: 1698778057
   */
  endTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsRequestSchema: Schema<EventsRequest> = s.object<EventsRequest>(
  {
    entity: s.record(s.string(), s.string()),
    startTime: s.string(),
    endTime: s.string(),
    _keysMap: {
      entity: "Entity",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
