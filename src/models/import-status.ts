import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The final status of the import task. This will be set to CANCELLED. */
export const ImportStatus = {
  InProgress: "IN_PROGRESS",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type ImportStatus = (typeof ImportStatus)[keyof typeof ImportStatus] | (string & {});

export const importStatusSchema: EnumSchema<ImportStatus> = s.enumOf<ImportStatus>(ImportStatus);
