import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can specify this parameter if you want to the operation to return only anomalies that are
 * currently either suppressed or unsuppressed.
 */
export const SuppressionState = {
  Suppressed: "SUPPRESSED",
  Unsuppressed: "UNSUPPRESSED",
} as const;
export type SuppressionState = (typeof SuppressionState)[keyof typeof SuppressionState] | (string & {});

export const suppressionStateSchema: EnumSchema<SuppressionState> =
  s.enumOf<SuppressionState>(SuppressionState);
