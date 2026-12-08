import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateComponentRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The new name of the component. */
  newComponentName?: string;
  /** The list of resource ARNs that belong to the component. */
  resourceList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateComponentRequestSchema: Schema<UpdateComponentRequest> = s.object<UpdateComponentRequest>(
  {
    resourceGroupName: s.string(),
    componentName: s.string(),
    newComponentName: s.optional(s.string()),
    resourceList: s.optional(s.array(s.string())),
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      componentName: "ComponentName",
      newComponentName: "NewComponentName",
      resourceList: "ResourceList",
    },
  },
  { additionalProperties: s.json() },
);
