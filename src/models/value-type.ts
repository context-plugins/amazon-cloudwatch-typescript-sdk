import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the configuration value. Valid values are string, boolean, int, double, and
 * long.
 */
export const ValueType = {
  String: "string",
  Boolean: "boolean",
  Int: "int",
  Double: "double",
  Long: "long",
} as const;
export type ValueType = (typeof ValueType)[keyof typeof ValueType] | (string & {});

export const valueTypeSchema: EnumSchema<ValueType> = s.enumOf<ValueType>(ValueType);
