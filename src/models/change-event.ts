import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeEventTypeSchema, type ChangeEventType } from "./change-event-type.js";

export type ChangeEvent = {
  /**
   * The timestamp when this change event occurred. When used in a raw HTTP Query API, it is
   * formatted as epoch time in seconds.
   */
  timestamp: string;
  /** The Amazon Web Services account ID where this change event occurred. */
  accountId: string;
  /** The Amazon Web Services region where this change event occurred. */
  region: string;
  /**
   * The entity (service or resource) that was affected by this change event, including its key
   * attributes. This is a string-to-string map. It can include the following fields. Type
   * designates the type of object this is. ResourceType specifies the type of the resource. This
   * field is used only when the value of the Type field is Resource or AWS::Resource. Name
   * specifies the name of the object. This is used only if the value of the Type field is Service,
   * RemoteService, or AWS::Service. Identifier identifies the resource objects of this resource.
   * This is used only if the value of the Type field is Res
   */
  entity: Record<string, string>;
  /** The type of change event that occurred, such as DEPLOYMENT. */
  changeEventType: ChangeEventType;
  /**
   * A unique identifier for this change event. For CloudTrail-based events, this is the CloudTrail
   * event id. For other events, this will be Unknown.
   */
  eventId: string;
  /** The name of the user who initiated this change event, if available. */
  userName?: string;
  /** The name or description of this change event. */
  eventName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeEventSchema: Schema<ChangeEvent> = s.object<ChangeEvent>(
  {
    timestamp: s.string(),
    accountId: s.string(),
    region: s.string(),
    entity: s.record(s.string(), s.string()),
    changeEventType: changeEventTypeSchema,
    eventId: s.string(),
    userName: s.optional(s.string()),
    eventName: s.optional(s.string()),
    _keysMap: {
      timestamp: "Timestamp",
      accountId: "AccountId",
      region: "Region",
      entity: "Entity",
      changeEventType: "ChangeEventType",
      eventId: "EventId",
      userName: "UserName",
      eventName: "EventName",
    },
  },
  { additionalProperties: s.json() },
);
