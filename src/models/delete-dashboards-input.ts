import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDashboardsInput = {
  /** The dashboards to be deleted. This parameter is required. */
  dashboardNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDashboardsInputSchema: Schema<DeleteDashboardsInput> = s.object<DeleteDashboardsInput>(
  {
    dashboardNames: s.array(s.string()),
    _keysMap: {
      dashboardNames: "DashboardNames",
    },
  },
  { additionalProperties: s.json() },
);
