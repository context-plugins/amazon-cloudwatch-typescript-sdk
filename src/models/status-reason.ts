import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason for the status of the delivery source. A status reason of RESOURCE_DELETED indicates
 * that the resource associated with the delivery source has been deleted. Note: This value is
 * defined for selective log types.
 */
export const StatusReason = {
  ResourceDeleted: "RESOURCE_DELETED",
} as const;
export type StatusReason = (typeof StatusReason)[keyof typeof StatusReason] | (string & {});

export const statusReasonSchema: EnumSchema<StatusReason> = s.enumOf<StatusReason>(StatusReason);
