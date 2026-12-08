import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopQueryResponse = {
  /** This is true if the query was stopped by the StopQuery operation. */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopQueryResponseSchema: Schema<StopQueryResponse> = s.object<StopQueryResponse>(
  {
    success: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
