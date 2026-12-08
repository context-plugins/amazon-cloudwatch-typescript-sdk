import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canarySchema, type Canary } from "./canary.js";

export type GetCanaryResponse = {
  canary?: Canary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCanaryResponseSchema: Schema<GetCanaryResponse> = s.object<GetCanaryResponse>(
  {
    canary: s.optional(s.lazy(() => canarySchema)),
    _keysMap: {
      canary: "Canary",
    },
  },
  { additionalProperties: s.json() },
);
