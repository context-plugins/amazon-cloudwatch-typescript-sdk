import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code of the export task. */
export const Code = {
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Pending: "PENDING",
  PendingCancel: "PENDING_CANCEL",
  Running: "RUNNING",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
