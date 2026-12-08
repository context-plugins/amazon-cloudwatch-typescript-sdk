import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationInfoSchema, type ApplicationInfo } from "./application-info.js";

export type UpdateApplicationResponse = {
  applicationInfo?: ApplicationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationResponseSchema: Schema<UpdateApplicationResponse> =
  s.object<UpdateApplicationResponse>(
    {
      applicationInfo: s.optional(s.lazy(() => applicationInfoSchema)),
      _keysMap: {
        applicationInfo: "ApplicationInfo",
      },
    },
    { additionalProperties: s.json() },
  );
