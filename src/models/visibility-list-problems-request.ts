import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether or not you can view the problem. If not specified, visible and ignored problems
 * are returned.
 */
export const VisibilityListProblemsRequest = {
  Ignored: "IGNORED",
  Visible: "VISIBLE",
} as const;
export type VisibilityListProblemsRequest =
  | (typeof VisibilityListProblemsRequest)[keyof typeof VisibilityListProblemsRequest]
  | (string & {});

export const visibilityListProblemsRequestSchema: EnumSchema<VisibilityListProblemsRequest> =
  s.enumOf<VisibilityListProblemsRequest>(VisibilityListProblemsRequest);
