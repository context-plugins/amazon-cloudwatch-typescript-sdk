import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason why this status event could not be processed, such as throttling or validation errors.
 */
export const FailedReason = {
  Throttled: "THROTTLED",
  InternalError: "INTERNAL_ERROR",
  ValidationError: "VALIDATION_ERROR",
} as const;
export type FailedReason = (typeof FailedReason)[keyof typeof FailedReason] | (string & {});

export const failedReasonSchema: EnumSchema<FailedReason> = s.enumOf<FailedReason>(FailedReason);
