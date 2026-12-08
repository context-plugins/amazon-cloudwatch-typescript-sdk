import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonCloudWatchDeliverySourceApiSchema,
  type StatusAmazonCloudWatchDeliverySourceApi,
} from "./status-amazon-cloud-watch-delivery-source-api.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";

export type DeliverySource = {
  /** The unique name of the delivery source. */
  name?: string;
  /** The Amazon Resource Name (ARN) that uniquely identifies this delivery source. */
  arn?: string;
  /**
   * This array contains the ARN of the Amazon Web Services resource that sends logs and is
   * represented by this delivery source. Currently, only one ARN can be in the array.
   */
  resourceArns?: string[];
  /** The Amazon Web Services service that is sending logs. */
  service?: string;
  /**
   * The type of log that the source is sending. For valid values for this parameter, see the
   * documentation for the source service.
   */
  logType?: string;
  /** The tags that have been assigned to this delivery source. */
  tags?: Record<string, string>;
  /** The map of key-value pairs that configure the delivery source. */
  deliverySourceConfiguration?: Record<string, string>;
  /**
   * The status of the delivery source. A delivery source can have the status ACTIVE or INACTIVE.
   * Note: This value is defined for selective log types.
   */
  status?: StatusAmazonCloudWatchDeliverySourceApi;
  /**
   * The reason for the status of the delivery source. A status reason of RESOURCE_DELETED indicates
   * that the resource associated with the delivery source has been deleted. Note: This value is
   * defined for selective log types.
   */
  statusReason?: StatusReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverySourceSchema: Schema<DeliverySource> = s.object<DeliverySource>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    resourceArns: s.optional(s.array(s.string())),
    service: s.optional(s.string()),
    logType: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    deliverySourceConfiguration: s.optional(s.record(s.string(), s.string())),
    status: s.optional(s.lazy(() => statusAmazonCloudWatchDeliverySourceApiSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonSchema)),
  },
  { additionalProperties: s.json() },
);
