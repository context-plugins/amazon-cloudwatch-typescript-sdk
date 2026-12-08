import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteApplicationRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApplicationRequestSchema: Schema<DeleteApplicationRequest> =
  s.object<DeleteApplicationRequest>(
    {
      resourceGroupName: s.string(),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
