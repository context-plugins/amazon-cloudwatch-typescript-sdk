import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundException = {
  resourceType?: string;
  resourceId?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionSchema: Schema<ResourceNotFoundException> =
  s.object<ResourceNotFoundException>(
    {
      resourceType: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
