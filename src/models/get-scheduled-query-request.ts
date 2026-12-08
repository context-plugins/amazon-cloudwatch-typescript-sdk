import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetScheduledQueryRequest = {
  /** The ARN or name of the scheduled query to retrieve. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduledQueryRequestSchema: Schema<GetScheduledQueryRequest> =
  s.object<GetScheduledQueryRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
