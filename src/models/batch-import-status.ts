import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BatchImportStatus = {
  InProgress: "IN_PROGRESS",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type BatchImportStatus = (typeof BatchImportStatus)[keyof typeof BatchImportStatus] | (string & {});

export const batchImportStatusSchema: EnumSchema<BatchImportStatus> =
  s.enumOf<BatchImportStatus>(BatchImportStatus);
