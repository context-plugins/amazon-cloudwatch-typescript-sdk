import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how the problem was resolved. If the value is AUTOMATIC, the system resolved the
 * problem. If the value is MANUAL, the user resolved the problem. If the value is UNRESOLVED, then
 * the problem is not resolved.
 */
export const ResolutionMethod = {
  Manual: "MANUAL",
  Automatic: "AUTOMATIC",
  Unresolved: "UNRESOLVED",
} as const;
export type ResolutionMethod = (typeof ResolutionMethod)[keyof typeof ResolutionMethod] | (string & {});

export const resolutionMethodSchema: EnumSchema<ResolutionMethod> =
  s.enumOf<ResolutionMethod>(ResolutionMethod);
