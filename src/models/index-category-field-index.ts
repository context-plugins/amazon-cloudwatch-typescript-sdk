import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of the field index: DEFAULT: Fields that CloudWatch Logs indexes by default.
 * Examples include \@logStream and \@data_format. CUSTOM: Fields that you added manually to the
 * field index policy. CloudWatch Logs always indexes these fields. These fields count toward the
 * quota of 20 fields for each log group. AUTO: Fields that CloudWatch Logs indexes automatically
 * based on your query patterns and usage. These fields do not count toward the field index quota.
 * CloudWatch Logs might update these fields based on changes in your query patterns. To keep a
 * field indexed permanently, add it to an
 */
export const IndexCategoryFieldIndex = {
  Default: "DEFAULT",
  Custom: "CUSTOM",
  Auto: "AUTO",
  Inactive: "INACTIVE",
} as const;
export type IndexCategoryFieldIndex =
  | (typeof IndexCategoryFieldIndex)[keyof typeof IndexCategoryFieldIndex]
  | (string & {});

export const indexCategoryFieldIndexSchema: EnumSchema<IndexCategoryFieldIndex> =
  s.enumOf<IndexCategoryFieldIndex>(IndexCategoryFieldIndex);
