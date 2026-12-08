import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the import task. Valid values are IN_PROGRESS, CANCELLED, COMPLETED and
 * FAILED.
 */
export const ImportStatusImport = {
  InProgress: "IN_PROGRESS",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type ImportStatusImport = (typeof ImportStatusImport)[keyof typeof ImportStatusImport] | (string & {});

export const importStatusImportSchema: EnumSchema<ImportStatusImport> =
  s.enumOf<ImportStatusImport>(ImportStatusImport);
