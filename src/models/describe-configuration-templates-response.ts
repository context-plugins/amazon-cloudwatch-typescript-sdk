import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationTemplateSchema, type ConfigurationTemplate } from "./configuration-template.js";

export type DescribeConfigurationTemplatesResponse = {
  /**
   * An array of objects, where each object describes one configuration template that matches the
   * filters that you specified in the request.
   */
  configurationTemplates?: ConfigurationTemplate[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationTemplatesResponseSchema: Schema<DescribeConfigurationTemplatesResponse> =
  s.object<DescribeConfigurationTemplatesResponse>(
    {
      configurationTemplates: s.optional(s.array(s.lazy(() => configurationTemplateSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
