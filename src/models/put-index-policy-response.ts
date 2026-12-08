import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexPolicySchema, type IndexPolicy } from "./index-policy.js";

export type PutIndexPolicyResponse = {
  indexPolicy?: IndexPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putIndexPolicyResponseSchema: Schema<PutIndexPolicyResponse> = s.object<PutIndexPolicyResponse>(
  {
    indexPolicy: s.optional(s.lazy(() => indexPolicySchema)),
  },
  { additionalProperties: s.json() },
);
