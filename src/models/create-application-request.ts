import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationinsightsTagSchema, type ApplicationinsightsTag } from "./applicationinsights-tag.js";
import { groupingTypeSchema, type GroupingType } from "./grouping-type.js";

export type CreateApplicationRequest = {
  /** The name of the resource group. */
  resourceGroupName?: string;
  /** When set to true, creates opsItems for any problems detected on an application. */
  opsCenterEnabled?: boolean;
  /**
   * Indicates whether Application Insights can listen to CloudWatch events for the application
   * resources, such as instance terminated, failed deployment, and others.
   */
  cweMonitorEnabled?: boolean;
  /**
   * The SNS topic provided to Application Insights that is associated to the created opsItem.
   * Allows you to receive notifications for updates to the opsItem.
   */
  opsItemSnsTopicArn?: string;
  /** The SNS notification topic ARN. */
  snsNotificationArn?: string;
  /**
   * List of tags to add to the application. tag key (Key) and an associated tag value (Value). The
   * maximum length of a tag key is 128 characters. The maximum length of a tag value is 256
   * characters.
   */
  tags?: ApplicationinsightsTag[];
  /**
   * Indicates whether Application Insights automatically configures unmonitored resources in the
   * resource group.
   */
  autoConfigEnabled?: boolean;
  /**
   * Configures all of the resources in the resource group by applying the recommended
   * configurations.
   */
  autoCreate?: boolean;
  /**
   * Application Insights can create applications based on a resource group or on an account. To
   * create an account-based application using all of the resources in the account, set this
   * parameter to ACCOUNT_BASED.
   */
  groupingType?: GroupingType;
  /**
   * If set to true, the managed policies for SSM and CW will be attached to the instance roles if
   * they are missing.
   */
  attachMissingPermission?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationRequestSchema: Schema<CreateApplicationRequest> =
  s.object<CreateApplicationRequest>(
    {
      resourceGroupName: s.optional(s.string()),
      opsCenterEnabled: s.optional(s.boolean()),
      cweMonitorEnabled: s.optional(s.boolean()),
      opsItemSnsTopicArn: s.optional(s.string()),
      snsNotificationArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => applicationinsightsTagSchema))),
      autoConfigEnabled: s.optional(s.boolean()),
      autoCreate: s.optional(s.boolean()),
      groupingType: s.optional(s.lazy(() => groupingTypeSchema)),
      attachMissingPermission: s.optional(s.boolean()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        opsCenterEnabled: "OpsCenterEnabled",
        cweMonitorEnabled: "CWEMonitorEnabled",
        opsItemSnsTopicArn: "OpsItemSNSTopicArn",
        snsNotificationArn: "SNSNotificationArn",
        tags: "Tags",
        autoConfigEnabled: "AutoConfigEnabled",
        autoCreate: "AutoCreate",
        groupingType: "GroupingType",
        attachMissingPermission: "AttachMissingPermission",
      },
    },
    { additionalProperties: s.json() },
  );
