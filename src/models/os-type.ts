import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system of the component. */
export const OsType = {
  Windows: "WINDOWS",
  Linux: "LINUX",
} as const;
export type OsType = (typeof OsType)[keyof typeof OsType] | (string & {});

export const osTypeSchema: EnumSchema<OsType> = s.enumOf<OsType>(OsType);
