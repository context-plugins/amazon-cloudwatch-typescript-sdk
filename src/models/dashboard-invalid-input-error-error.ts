import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dashboardValidationMessageSchema,
  type DashboardValidationMessage,
} from "./dashboard-validation-message.js";

export type DashboardInvalidInputErrorError = {
  message?: string;
  dashboardValidationMessages?: DashboardValidationMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardInvalidInputErrorErrorSchema: Schema<DashboardInvalidInputErrorError> =
  s.object<DashboardInvalidInputErrorError>(
    {
      message: s.optional(s.string()),
      dashboardValidationMessages: s.optional(s.array(s.lazy(() => dashboardValidationMessageSchema))),
    },
    { additionalProperties: s.json() },
  );
