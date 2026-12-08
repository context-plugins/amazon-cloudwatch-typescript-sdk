import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAmazonCloudWatchOperationsApi = {
  Explicit: "EXPLICIT",
  Prefix: "PREFIX",
  Regex: "REGEX",
} as const;
export type TypeAmazonCloudWatchOperationsApi =
  | (typeof TypeAmazonCloudWatchOperationsApi)[keyof typeof TypeAmazonCloudWatchOperationsApi]
  | (string & {});

export const typeAmazonCloudWatchOperationsApiSchema: EnumSchema<TypeAmazonCloudWatchOperationsApi> =
  s.enumOf<TypeAmazonCloudWatchOperationsApi>(TypeAmazonCloudWatchOperationsApi);
