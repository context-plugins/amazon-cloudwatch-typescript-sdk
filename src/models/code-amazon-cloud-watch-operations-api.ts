import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Error code indicating the type of failure. */
export const CodeAmazonCloudWatchOperationsApi = {
  ResourceNotFoundException: "ResourceNotFoundException",
  AccessDeniedException: "AccessDeniedException",
  InternalServiceException: "InternalServiceException",
} as const;
export type CodeAmazonCloudWatchOperationsApi =
  | (typeof CodeAmazonCloudWatchOperationsApi)[keyof typeof CodeAmazonCloudWatchOperationsApi]
  | (string & {});

export const codeAmazonCloudWatchOperationsApiSchema: EnumSchema<CodeAmazonCloudWatchOperationsApi> =
  s.enumOf<CodeAmazonCloudWatchOperationsApi>(CodeAmazonCloudWatchOperationsApi);
