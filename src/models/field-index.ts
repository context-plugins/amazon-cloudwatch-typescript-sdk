import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexCategoryFieldIndexSchema, type IndexCategoryFieldIndex } from "./index-category-field-index.js";
import { typeFieldIndexSchema, type TypeFieldIndex } from "./type-field-index.js";

export type FieldIndex = {
  /**
   * If this field index appears in an index policy that applies only to a single log group, the ARN
   * of that log group is displayed here.
   */
  logGroupIdentifier?: string;
  /** The string that this field index matches. */
  fieldIndexName?: string;
  /**
   * The most recent time that CloudWatch Logs scanned ingested log events to search for this field
   * index to improve the speed of future CloudWatch Logs Insights queries that search for this
   * field index.
   */
  lastScanTime?: number;
  /**
   * The time and date of the earliest log event that matches this field index, after the index
   * policy that contains it was created.
   */
  firstEventTime?: number;
  /** The time and date of the most recent log event that matches this field index. */
  lastEventTime?: number;
  /**
   * The type of index. Specify FACET for facet-based indexing or FIELD_INDEX for field-based
   * indexing. This determines how the field is indexed and can be queried.
   */
  type?: TypeFieldIndex;
  /**
   * The category of the field index: DEFAULT: Fields that CloudWatch Logs indexes by default.
   * Examples include \@logStream and \@data_format. CUSTOM: Fields that you added manually to the
   * field index policy. CloudWatch Logs always indexes these fields. These fields count toward the
   * quota of 20 fields for each log group. AUTO: Fields that CloudWatch Logs indexes automatically
   * based on your query patterns and usage. These fields do not count toward the field index quota.
   * CloudWatch Logs might update these fields based on changes in your query patterns. To keep a
   * field indexed permanently, add it to an
   */
  indexCategory?: IndexCategoryFieldIndex;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldIndexSchema: Schema<FieldIndex> = s.object<FieldIndex>(
  {
    logGroupIdentifier: s.optional(s.string()),
    fieldIndexName: s.optional(s.string()),
    lastScanTime: s.optional(s.int()),
    firstEventTime: s.optional(s.int()),
    lastEventTime: s.optional(s.int()),
    type: s.optional(s.lazy(() => typeFieldIndexSchema)),
    indexCategory: s.optional(s.lazy(() => indexCategoryFieldIndexSchema)),
  },
  { additionalProperties: s.json() },
);
