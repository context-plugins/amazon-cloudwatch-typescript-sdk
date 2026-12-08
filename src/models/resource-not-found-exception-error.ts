import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundExceptionError = {
  resourceType?: string;
  resourceId?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionErrorSchema: Schema<ResourceNotFoundExceptionError> =
  s.object<ResourceNotFoundExceptionError>(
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
