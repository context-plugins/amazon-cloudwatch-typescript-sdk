import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutDashboardInput = {
  /**
   * The name of the dashboard. If a dashboard with this name already exists, this call modifies
   * that dashboard, replacing its current contents. Otherwise, a new dashboard is created. The
   * maximum length is 255, and valid characters are A-Z, a-z, 0-9, "-", and "_". This parameter is
   * required.
   */
  dashboardName: string;
  /**
   * The detailed information about the dashboard in JSON format, including the widgets to include
   * and their location on the dashboard. This parameter is required. For more information about the
   * syntax, see Dashboard Body Structure and Syntax.
   */
  dashboardBody: string;
  /**
   * A list of key-value pairs to associate with the dashboard. You can associate as many as 50 tags
   * with a dashboard. Tags can help you organize and categorize your dashboards. You can also use
   * them to scope user permissions by granting a user permission to access or change only
   * dashboards with certain tag values. You can use this parameter only when creating a new
   * dashboard. If you specify Tags when updating an existing dashboard, the tag updates are
   * ignored. To add or update tags on an existing dashboard, use TagResource. To remove tags, use
   * UntagResource.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDashboardInputSchema: Schema<PutDashboardInput> = s.object<PutDashboardInput>(
  {
    dashboardName: s.string(),
    dashboardBody: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      dashboardName: "DashboardName",
      dashboardBody: "DashboardBody",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
