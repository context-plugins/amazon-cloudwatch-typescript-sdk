import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importStatisticsSchema, type ImportStatistics } from "./import-statistics.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";

export type CancelImportTaskResponse = {
  /** The ID of the cancelled import task. */
  importId?: string;
  importStatistics?: ImportStatistics;
  /** The final status of the import task. This will be set to CANCELLED. */
  importStatus?: ImportStatus;
  /**
   * The timestamp when the import task was created, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  creationTime?: number;
  /**
   * The timestamp when the import task was cancelled, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelImportTaskResponseSchema: Schema<CancelImportTaskResponse> =
  s.object<CancelImportTaskResponse>(
    {
      importId: s.optional(s.string()),
      importStatistics: s.optional(s.lazy(() => importStatisticsSchema)),
      importStatus: s.optional(s.lazy(() => importStatusSchema)),
      creationTime: s.optional(s.int()),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
