import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type to convert the field value to. Valid values are integer, double, string and boolean. */
export const TypeAmazonCloudWatchTransformerApi = {
  Boolean: "boolean",
  Integer: "integer",
  Double: "double",
  String: "string",
} as const;
export type TypeAmazonCloudWatchTransformerApi =
  | (typeof TypeAmazonCloudWatchTransformerApi)[keyof typeof TypeAmazonCloudWatchTransformerApi]
  | (string & {});

export const typeAmazonCloudWatchTransformerApiSchema: EnumSchema<TypeAmazonCloudWatchTransformerApi> =
  s.enumOf<TypeAmazonCloudWatchTransformerApi>(TypeAmazonCloudWatchTransformerApi);
