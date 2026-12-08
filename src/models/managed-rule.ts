import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ManagedRule = {
  /**
   * The template name for the managed Contributor Insights rule, as returned by
   * ListManagedInsightRules.
   */
  templateName: string;
  /** The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. */
  resourceArn: string;
  /**
   * A list of key-value pairs that you can associate with a managed Contributor Insights rule. You
   * can associate as many as 50 tags with a rule. Tags can help you organize and categorize your
   * resources. You also can use them to scope user permissions by granting a user permission to
   * access or change only the resources that have certain tag values. To associate tags with a
   * rule, you must have the cloudwatch:TagResource permission in addition to the
   * cloudwatch:PutInsightRule permission. If you are using this operation to update an existing
   * Contributor Insights rule, any tags that you specify in this
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedRuleSchema: Schema<ManagedRule> = s.object<ManagedRule>(
  {
    templateName: s.string(),
    resourceArn: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      templateName: "TemplateName",
      resourceArn: "ResourceARN",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
