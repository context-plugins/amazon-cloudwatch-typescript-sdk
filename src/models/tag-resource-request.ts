import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch resource that you want to set tags for. The
   * ARN format of an Application Signals SLO is arn:aws:cloudwatch:Region:account-id:slo:slo-name
   * For more information about ARN format, see Resource Types Defined by Amazon CloudWatch in the
   * Amazon Web Services General Reference.
   */
  resourceArn: string;
  /** The list of key-value pairs to associate with the alarm. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceArn: "ResourceArn",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
