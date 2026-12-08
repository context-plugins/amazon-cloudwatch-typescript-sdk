import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canarySchema, type Canary } from "./canary.js";

export type CreateCanaryResponse = {
  canary?: Canary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCanaryResponseSchema: Schema<CreateCanaryResponse> = s.object<CreateCanaryResponse>(
  {
    canary: s.optional(s.lazy(() => canarySchema)),
    _keysMap: {
      canary: "Canary",
    },
  },
  { additionalProperties: s.json() },
);
