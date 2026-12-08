import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApplicationRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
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
  /**
   * The SNS topic ARN. Allows you to receive SNS notifications for updates and issues with an
   * application.
   */
  snsNotificationArn?: string;
  /** Disassociates the SNS topic from the opsItem created for detected problems. */
  removeSnsTopic?: boolean;
  /** Turns auto-configuration on or off. */
  autoConfigEnabled?: boolean;
  /**
   * If set to true, the managed policies for SSM and CW will be attached to the instance roles if
   * they are missing.
   */
  attachMissingPermission?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationRequestSchema: Schema<UpdateApplicationRequest> =
  s.object<UpdateApplicationRequest>(
    {
      resourceGroupName: s.string(),
      opsCenterEnabled: s.optional(s.boolean()),
      cweMonitorEnabled: s.optional(s.boolean()),
      opsItemSnsTopicArn: s.optional(s.string()),
      snsNotificationArn: s.optional(s.string()),
      removeSnsTopic: s.optional(s.boolean()),
      autoConfigEnabled: s.optional(s.boolean()),
      attachMissingPermission: s.optional(s.boolean()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        opsCenterEnabled: "OpsCenterEnabled",
        cweMonitorEnabled: "CWEMonitorEnabled",
        opsItemSnsTopicArn: "OpsItemSNSTopicArn",
        snsNotificationArn: "SNSNotificationArn",
        removeSnsTopic: "RemoveSNSTopic",
        autoConfigEnabled: "AutoConfigEnabled",
        attachMissingPermission: "AttachMissingPermission",
      },
    },
    { additionalProperties: s.json() },
  );
