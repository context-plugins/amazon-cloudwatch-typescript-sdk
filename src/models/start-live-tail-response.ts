import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startLiveTailResponseStreamSchema,
  type StartLiveTailResponseStream,
} from "./start-live-tail-response-stream.js";

export type StartLiveTailResponse = {
  /** Exactly one member is set. */
  responseStream?: StartLiveTailResponseStream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startLiveTailResponseSchema: Schema<StartLiveTailResponse> = s.object<StartLiveTailResponse>(
  {
    responseStream: s.optional(s.lazy(() => startLiveTailResponseStreamSchema)),
  },
  { additionalProperties: s.json() },
);
