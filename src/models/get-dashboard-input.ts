import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDashboardInput = {
  /** The name of the dashboard to be described. */
  dashboardName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardInputSchema: Schema<GetDashboardInput> = s.object<GetDashboardInput>(
  {
    dashboardName: s.string(),
    _keysMap: {
      dashboardName: "DashboardName",
    },
  },
  { additionalProperties: s.json() },
);
