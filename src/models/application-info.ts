import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { discoveryTypeSchema, type DiscoveryType } from "./discovery-type.js";

export type ApplicationInfo = {
  /** The Amazon Web Services account ID for the owner of the application. */
  accountId?: string;
  /** The name of the resource group used for the application. */
  resourceGroupName?: string;
  /** The lifecycle of the application. */
  lifeCycle?: string;
  /**
   * The SNS topic provided to Application Insights that is associated to the created opsItems to
   * receive SNS notifications for opsItem updates.
   */
  opsItemSnsTopicArn?: string;
  /** The SNS topic ARN that is associated with SNS notifications for updates or issues. */
  snsNotificationArn?: string;
  /**
   * Indicates whether Application Insights will create opsItems for any problem detected by
   * Application Insights for an application.
   */
  opsCenterEnabled?: boolean;
  /**
   * Indicates whether Application Insights can listen to CloudWatch events for the application
   * resources, such as instance terminated, failed deployment, and others.
   */
  cweMonitorEnabled?: boolean;
  /**
   * The issues on the user side that block Application Insights from successfully monitoring an
   * application. Example remarks include: “Configuring application, detected 1 Errors, 3 Warnings”
   * “Configuring application, detected 1 Unconfigured Components”
   */
  remarks?: string;
  /** Indicates whether auto-configuration is turned on for this application. */
  autoConfigEnabled?: boolean;
  /** The method used by Application Insights to onboard your resources. */
  discoveryType?: DiscoveryType;
  /**
   * If set to true, the managed policies for SSM and CW will be attached to the instance roles if
   * they are missing.
   */
  attachMissingPermission?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationInfoSchema: Schema<ApplicationInfo> = s.object<ApplicationInfo>(
  {
    accountId: s.optional(s.string()),
    resourceGroupName: s.optional(s.string()),
    lifeCycle: s.optional(s.string()),
    opsItemSnsTopicArn: s.optional(s.string()),
    snsNotificationArn: s.optional(s.string()),
    opsCenterEnabled: s.optional(s.boolean()),
    cweMonitorEnabled: s.optional(s.boolean()),
    remarks: s.optional(s.string()),
    autoConfigEnabled: s.optional(s.boolean()),
    discoveryType: s.optional(s.lazy(() => discoveryTypeSchema)),
    attachMissingPermission: s.optional(s.boolean()),
    _keysMap: {
      accountId: "AccountId",
      resourceGroupName: "ResourceGroupName",
      lifeCycle: "LifeCycle",
      opsItemSnsTopicArn: "OpsItemSNSTopicArn",
      snsNotificationArn: "SNSNotificationArn",
      opsCenterEnabled: "OpsCenterEnabled",
      cweMonitorEnabled: "CWEMonitorEnabled",
      remarks: "Remarks",
      autoConfigEnabled: "AutoConfigEnabled",
      discoveryType: "DiscoveryType",
      attachMissingPermission: "AttachMissingPermission",
    },
  },
  { additionalProperties: s.json() },
);
