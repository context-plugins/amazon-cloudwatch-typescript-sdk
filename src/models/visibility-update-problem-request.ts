import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The visibility of a problem. When you pass a value of IGNORED, the problem is removed from the
 * default view, and all notifications for the problem are suspended. When VISIBLE is passed, the
 * IGNORED action is reversed.
 */
export const VisibilityUpdateProblemRequest = {
  Ignored: "IGNORED",
  Visible: "VISIBLE",
} as const;
export type VisibilityUpdateProblemRequest =
  | (typeof VisibilityUpdateProblemRequest)[keyof typeof VisibilityUpdateProblemRequest]
  | (string & {});

export const visibilityUpdateProblemRequestSchema: EnumSchema<VisibilityUpdateProblemRequest> =
  s.enumOf<VisibilityUpdateProblemRequest>(VisibilityUpdateProblemRequest);
