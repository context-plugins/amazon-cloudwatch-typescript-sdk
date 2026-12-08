import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAppMonitorResponse = {
  /** The unique ID of the new app monitor. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAppMonitorResponseSchema: Schema<CreateAppMonitorResponse> =
  s.object<CreateAppMonitorResponse>(
    {
      id: s.optional(s.string()),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
