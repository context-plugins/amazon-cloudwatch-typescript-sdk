import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importFilterSchema, type ImportFilter } from "./import-filter.js";
import { importStatisticsSchema, type ImportStatistics } from "./import-statistics.js";
import { importStatusImportSchema, type ImportStatusImport } from "./import-status-import.js";

export type Import = {
  /** The unique identifier of the import task. */
  importId?: string;
  /** The ARN of the CloudTrail Lake Event Data Store being imported from. */
  importSourceArn?: string;
  /**
   * The current status of the import task. Valid values are IN_PROGRESS, CANCELLED, COMPLETED and
   * FAILED.
   */
  importStatus?: ImportStatusImport;
  /** The ARN of the managed CloudWatch Logs log group where the events are being imported to. */
  importDestinationArn?: string;
  importStatistics?: ImportStatistics;
  importFilter?: ImportFilter;
  /**
   * The timestamp when the import task was created, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  creationTime?: number;
  /**
   * The timestamp when the import task was last updated, expressed as the number of milliseconds
   * after Jan 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** Error message related to any failed imports */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSchema: Schema<Import> = s.object<Import>(
  {
    importId: s.optional(s.string()),
    importSourceArn: s.optional(s.string()),
    importStatus: s.optional(s.lazy(() => importStatusImportSchema)),
    importDestinationArn: s.optional(s.string()),
    importStatistics: s.optional(s.lazy(() => importStatisticsSchema)),
    importFilter: s.optional(s.lazy(() => importFilterSchema)),
    creationTime: s.optional(s.int()),
    lastUpdatedTime: s.optional(s.int()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
