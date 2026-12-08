import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the problem. Arguments can be passed for only problems that show a status of
 * RECOVERING.
 */
export const UpdateStatus = {
  Resolved: "RESOLVED",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
