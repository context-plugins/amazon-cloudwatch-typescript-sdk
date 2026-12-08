import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DeliveryConfiguration = {
  /**
   * This string allows re-configuring the S3 object prefix to contain either static or variable
   * sections. The valid variables to use in the suffix path vary by log type. To find the values
   * supported for the suffix path for each log type, use the DescribeConfigurationTemplates
   * operation and check the allowedSuffixPathFields field in the response. For more information
   * about how the destination prefix, suffix path, and Hive-compatible setting determine the Amazon
   * S3 object key, see Amazon S3 object key for V2 deliveries.
   */
  suffixPath?: string;
  /**
   * This parameter causes the S3 objects that contain delivered logs to use a prefix structure that
   * allows for integration with Apache Hive.
   */
  enableHiveCompatiblePath?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DeliveryConfigurationSchema: Schema<S3DeliveryConfiguration> =
  s.object<S3DeliveryConfiguration>(
    {
      suffixPath: s.optional(s.string()),
      enableHiveCompatiblePath: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
