import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDashboardOutput = {
  /** The Amazon Resource Name (ARN) of the dashboard. */
  dashboardArn?: string;
  /**
   * The detailed information about the dashboard, including what widgets are included and their
   * location on the dashboard. For more information about the DashboardBody syntax, see Dashboard
   * Body Structure and Syntax.
   */
  dashboardBody?: string;
  /** The name of the dashboard. */
  dashboardName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardOutputSchema: Schema<GetDashboardOutput> = s.object<GetDashboardOutput>(
  {
    dashboardArn: s.optional(s.string()),
    dashboardBody: s.optional(s.string()),
    dashboardName: s.optional(s.string()),
    _keysMap: {
      dashboardArn: "DashboardArn",
      dashboardBody: "DashboardBody",
      dashboardName: "DashboardName",
    },
  },
  { additionalProperties: s.json() },
);
