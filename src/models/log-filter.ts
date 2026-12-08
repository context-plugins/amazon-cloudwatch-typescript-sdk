import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log filter of the observation. */
export const LogFilter = {
  Error: "ERROR",
  Warn: "WARN",
  Info: "INFO",
} as const;
export type LogFilter = (typeof LogFilter)[keyof typeof LogFilter] | (string & {});

export const logFilterSchema: EnumSchema<LogFilter> = s.enumOf<LogFilter>(LogFilter);
