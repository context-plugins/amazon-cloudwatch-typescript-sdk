import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonCloudWatchOperationsApiSchema,
  type CodeAmazonCloudWatchOperationsApi,
} from "./code-amazon-cloud-watch-operations-api.js";

export type BatchDeleteError = {
  /** ARN of the configuration that failed to delete. */
  resourceArn: string;
  /** Error code indicating the type of failure. */
  code: CodeAmazonCloudWatchOperationsApi;
  /** Descriptive error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteErrorSchema: Schema<BatchDeleteError> = s.object<BatchDeleteError>(
  {
    resourceArn: s.string(),
    code: codeAmazonCloudWatchOperationsApiSchema,
    message: s.string(),
    _keysMap: {
      resourceArn: "ResourceArn",
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
