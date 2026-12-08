import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventResourceTypeSchema, type EventResourceType } from "./event-resource-type.js";
import { eventStatusSchema, type EventStatus } from "./event-status.js";

export type ConfigurationEvent = {
  /** The name of the resource group of the application to which the configuration event belongs. */
  resourceGroupName?: string;
  /**
   * The Amazon Web Services account ID for the owner of the application to which the configuration
   * event belongs.
   */
  accountId?: string;
  /** The resource monitored by Application Insights. */
  monitoredResourceArn?: string;
  /**
   * The status of the configuration update event. Possible values include INFO, WARN, and ERROR.
   */
  eventStatus?: EventStatus;
  /**
   * The resource type that Application Insights attempted to configure, for example,
   * CLOUDWATCH_ALARM.
   */
  eventResourceType?: EventResourceType;
  /** The timestamp of the event. */
  eventTime?: Date;
  /** The details of the event in plain text. */
  eventDetail?: string;
  /** The name of the resource Application Insights attempted to configure. */
  eventResourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationEventSchema: Schema<ConfigurationEvent> = s.object<ConfigurationEvent>(
  {
    resourceGroupName: s.optional(s.string()),
    accountId: s.optional(s.string()),
    monitoredResourceArn: s.optional(s.string()),
    eventStatus: s.optional(s.lazy(() => eventStatusSchema)),
    eventResourceType: s.optional(s.lazy(() => eventResourceTypeSchema)),
    eventTime: s.optional(s.dateTime()),
    eventDetail: s.optional(s.string()),
    eventResourceName: s.optional(s.string()),
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      accountId: "AccountId",
      monitoredResourceArn: "MonitoredResourceARN",
      eventStatus: "EventStatus",
      eventResourceType: "EventResourceType",
      eventTime: "EventTime",
      eventDetail: "EventDetail",
      eventResourceName: "EventResourceName",
    },
  },
  { additionalProperties: s.json() },
);
