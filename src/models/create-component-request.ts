import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateComponentRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The list of resource ARNs that belong to the component. */
  resourceList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComponentRequestSchema: Schema<CreateComponentRequest> = s.object<CreateComponentRequest>(
  {
    resourceGroupName: s.string(),
    componentName: s.string(),
    resourceList: s.array(s.string()),
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      componentName: "ComponentName",
      resourceList: "ResourceList",
    },
  },
  { additionalProperties: s.json() },
);
