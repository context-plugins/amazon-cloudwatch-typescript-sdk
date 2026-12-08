import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dashboardValidationMessageSchema,
  type DashboardValidationMessage,
} from "./dashboard-validation-message.js";

export type DashboardInvalidInputError = {
  message?: string;
  dashboardValidationMessages?: DashboardValidationMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardInvalidInputErrorSchema: Schema<DashboardInvalidInputError> =
  s.object<DashboardInvalidInputError>(
    {
      message: s.optional(s.string()),
      dashboardValidationMessages: s.optional(s.array(s.lazy(() => dashboardValidationMessageSchema))),
    },
    { additionalProperties: s.json() },
  );
