import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this to specify whether the suppression to be temporary or infinite. If you specify LIMITED,
 * you must also specify a suppressionPeriod. If you specify INFINITE, any value for
 * suppressionPeriod is ignored.
 */
export const SuppressionType = {
  Limited: "LIMITED",
  Infinite: "INFINITE",
} as const;
export type SuppressionType = (typeof SuppressionType)[keyof typeof SuppressionType] | (string & {});

export const suppressionTypeSchema: EnumSchema<SuppressionType> = s.enumOf<SuppressionType>(SuppressionType);
