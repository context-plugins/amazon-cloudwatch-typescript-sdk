import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dashboardValidationMessageSchema,
  type DashboardValidationMessage,
} from "./dashboard-validation-message.js";

export type PutDashboardOutput = {
  /**
   * If the input for PutDashboard was correct and the dashboard was successfully created or
   * modified, this result is empty. If this result includes only warning messages, then the input
   * was valid enough for the dashboard to be created or modified, but some elements of the
   * dashboard might not render. If this result includes error messages, the input was not valid and
   * the operation failed.
   */
  dashboardValidationMessages?: DashboardValidationMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDashboardOutputSchema: Schema<PutDashboardOutput> = s.object<PutDashboardOutput>(
  {
    dashboardValidationMessages: s.optional(s.array(s.lazy(() => dashboardValidationMessageSchema))),
    _keysMap: {
      dashboardValidationMessages: "DashboardValidationMessages",
    },
  },
  { additionalProperties: s.json() },
);
