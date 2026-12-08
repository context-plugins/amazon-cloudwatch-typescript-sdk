import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of this query. Possible values are Cancelled, Complete, Failed, Running, Scheduled,
 * and Unknown.
 */
export const StatusQueryInfo = {
  Scheduled: "Scheduled",
  Running: "Running",
  Complete: "Complete",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Timeout: "Timeout",
  Unknown: "Unknown",
} as const;
export type StatusQueryInfo = (typeof StatusQueryInfo)[keyof typeof StatusQueryInfo] | (string & {});

export const statusQueryInfoSchema: EnumSchema<StatusQueryInfo> = s.enumOf<StatusQueryInfo>(StatusQueryInfo);
