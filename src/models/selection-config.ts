import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonCloudWatchOperationsApiSchema,
  type TypeAmazonCloudWatchOperationsApi,
} from "./type-amazon-cloud-watch-operations-api.js";

export type SelectionConfig = {
  type: TypeAmazonCloudWatchOperationsApi;
  /**
   * A prefix string or regular expression that specifies which operations to include in a
   * service-level SLO. When SelectionType is PREFIX, this value is a prefix string that matches the
   * beginning of operation names. When SelectionType is REGEX, this value is a regular expression
   * that matches operation names.
   */
  pattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selectionConfigSchema: Schema<SelectionConfig> = s.object<SelectionConfig>(
  {
    type: typeAmazonCloudWatchOperationsApiSchema,
    pattern: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      pattern: "Pattern",
    },
  },
  { additionalProperties: s.json() },
);
