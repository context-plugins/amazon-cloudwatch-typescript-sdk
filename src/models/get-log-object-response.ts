import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  getLogObjectResponseStreamSchema,
  type GetLogObjectResponseStream,
} from "./get-log-object-response-stream.js";

export type GetLogObjectResponse = {
  /** Exactly one member is set. */
  fieldStream?: GetLogObjectResponseStream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogObjectResponseSchema: Schema<GetLogObjectResponse> = s.object<GetLogObjectResponse>(
  {
    fieldStream: s.optional(s.lazy(() => getLogObjectResponseStreamSchema)),
  },
  { additionalProperties: s.json() },
);
