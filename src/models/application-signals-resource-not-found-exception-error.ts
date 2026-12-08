import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationSignalsResourceNotFoundExceptionError = {
  /** The resource type is not valid. */
  resourceType: string;
  /** Can't find the resource id. */
  resourceId: string;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSignalsResourceNotFoundExceptionErrorSchema: Schema<ApplicationSignalsResourceNotFoundExceptionError> =
  s.object<ApplicationSignalsResourceNotFoundExceptionError>(
    {
      resourceType: s.string(),
      resourceId: s.string(),
      message: s.string(),
      _keysMap: {
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
