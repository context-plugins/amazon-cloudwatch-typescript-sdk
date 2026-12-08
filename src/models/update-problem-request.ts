import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";
import {
  visibilityUpdateProblemRequestSchema,
  type VisibilityUpdateProblemRequest,
} from "./visibility-update-problem-request.js";

export type UpdateProblemRequest = {
  /** The ID of the problem. */
  problemId: string;
  /**
   * The status of the problem. Arguments can be passed for only problems that show a status of
   * RECOVERING.
   */
  updateStatus?: UpdateStatus;
  /**
   * The visibility of a problem. When you pass a value of IGNORED, the problem is removed from the
   * default view, and all notifications for the problem are suspended. When VISIBLE is passed, the
   * IGNORED action is reversed.
   */
  visibility?: VisibilityUpdateProblemRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProblemRequestSchema: Schema<UpdateProblemRequest> = s.object<UpdateProblemRequest>(
  {
    problemId: s.string(),
    updateStatus: s.optional(s.lazy(() => updateStatusSchema)),
    visibility: s.optional(s.lazy(() => visibilityUpdateProblemRequestSchema)),
    _keysMap: {
      problemId: "ProblemId",
      updateStatus: "UpdateStatus",
      visibility: "Visibility",
    },
  },
  { additionalProperties: s.json() },
);
