import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteComponentRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteComponentRequestSchema: Schema<DeleteComponentRequest> = s.object<DeleteComponentRequest>(
  {
    resourceGroupName: s.string(),
    componentName: s.string(),
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      componentName: "ComponentName",
    },
  },
  { additionalProperties: s.json() },
);
