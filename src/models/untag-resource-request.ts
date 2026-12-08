import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch resource that you want to delete tags from.
   * The ARN format of an Application Signals SLO is
   * arn:aws:cloudwatch:Region:account-id:slo:slo-name For more information about ARN format, see
   * Resource Types Defined by Amazon CloudWatch in the Amazon Web Services General Reference.
   */
  resourceArn: string;
  /** The list of tag keys to remove from the resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceArn",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
