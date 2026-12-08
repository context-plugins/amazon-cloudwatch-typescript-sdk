import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonCloudWatchTransformerApiSchema,
  type TypeAmazonCloudWatchTransformerApi,
} from "./type-amazon-cloud-watch-transformer-api.js";

export type TypeConverterEntry = {
  /** The key with the value that is to be converted to a different type. */
  key: string;
  /**
   * The type to convert the field value to. Valid values are integer, double, string and boolean.
   */
  type: TypeAmazonCloudWatchTransformerApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeConverterEntrySchema: Schema<TypeConverterEntry> = s.object<TypeConverterEntry>(
  {
    key: s.string(),
    type: typeAmazonCloudWatchTransformerApiSchema,
  },
  { additionalProperties: s.json() },
);
