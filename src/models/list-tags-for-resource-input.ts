import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceInput = {
  /**
   * The ARN of the CloudWatch resource that you want to view tags for. The ARN format of an alarm
   * is arn:aws:cloudwatch:Region:account-id:alarm:alarm-name The ARN format of a Contributor
   * Insights rule is arn:aws:cloudwatch:Region:account-id:insight-rule/insight-rule-name The ARN
   * format of a dashboard is arn:aws:cloudwatch::account-id:dashboard/dashboard-name The ARN format
   * of a metric stream is arn:aws:cloudwatch:Region:account-id:metric-stream/metric-stream-name For
   * more information about ARN format, see Resource Types Defined by Amazon CloudWatch in the
   * Amazon Web Services General Reference.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceInputSchema: Schema<ListTagsForResourceInput> =
  s.object<ListTagsForResourceInput>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "ResourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
