import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpenSearchResourceConfig = {
  /**
   * To have the vended dashboard data encrypted with KMS instead of the CloudWatch Logs default
   * encryption method, specify the ARN of the KMS key that you want to use.
   */
  kmsKeyArn?: string;
  /**
   * Specify the ARN of an IAM role that CloudWatch Logs will use to create the integration. This
   * role must have the permissions necessary to access the OpenSearch Service collection to be able
   * to create the dashboards. For more information about the permissions needed, see Permissions
   * that the integration needs in the CloudWatch Logs User Guide.
   */
  dataSourceRoleArn: string;
  /**
   * Specify the ARNs of IAM roles and IAM users who you want to grant permission to for viewing the
   * dashboards. In addition to specifying these users here, you must also grant them the
   * CloudWatchOpenSearchDashboardAccess IAM policy. For more information, see IAM policies for
   * users.
   */
  dashboardViewerPrincipals: string[];
  /**
   * If you want to use an existing OpenSearch Service application for your integration with
   * OpenSearch Service, specify it here. If you omit this, a new application will be created.
   */
  applicationArn?: string;
  /**
   * Specify how many days that you want the data derived by OpenSearch Service to be retained in
   * the index that the dashboard refers to. This also sets the maximum time period that you can
   * choose when viewing data in the dashboard. Choosing a longer time frame will incur additional
   * costs.
   */
  retentionDays: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchResourceConfigSchema: Schema<OpenSearchResourceConfig> =
  s.object<OpenSearchResourceConfig>(
    {
      kmsKeyArn: s.optional(s.string()),
      dataSourceRoleArn: s.string(),
      dashboardViewerPrincipals: s.array(s.string()),
      applicationArn: s.optional(s.string()),
      retentionDays: s.int(),
    },
    { additionalProperties: s.json() },
  );
