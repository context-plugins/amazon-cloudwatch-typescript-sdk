import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDashboardsInput = {
  /**
   * If you specify this parameter, only the dashboards with names starting with the specified
   * string are listed. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, ".", "-",
   * and "_".
   */
  dashboardNamePrefix?: string;
  /** The token returned by a previous call to indicate that there is more data available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsInputSchema: Schema<ListDashboardsInput> = s.object<ListDashboardsInput>(
  {
    dashboardNamePrefix: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      dashboardNamePrefix: "DashboardNamePrefix",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
