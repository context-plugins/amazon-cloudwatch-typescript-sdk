import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexCategorySchema, type IndexCategory } from "./index-category.js";

export type DescribeFieldIndexesRequest = {
  /**
   * An array containing the names or ARNs of the log groups that you want to retrieve field indexes
   * for.
   */
  logGroupIdentifiers: string[];
  /**
   * The index categories to return. The following values are supported: DEFAULT: Fields that
   * CloudWatch Logs indexes by default. Examples include \@logStream and \@data_format. CUSTOM:
   * Fields that you added manually to the field index policy. CloudWatch Logs always indexes these
   * fields. These fields count toward the quota of 20 fields for each log group. AUTO: Fields that
   * CloudWatch Logs indexes automatically based on your query patterns and usage. These fields do
   * not count toward the field index quota. CloudWatch Logs might update these fields based on
   * changes in your query patterns. To keep a fiel
   */
  indexCategories?: IndexCategory[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFieldIndexesRequestSchema: Schema<DescribeFieldIndexesRequest> =
  s.object<DescribeFieldIndexesRequest>(
    {
      logGroupIdentifiers: s.array(s.string()),
      indexCategories: s.optional(s.array(s.lazy(() => indexCategorySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
