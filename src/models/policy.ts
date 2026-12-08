import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Policy = {
  /** The contents of the delivery destination policy. */
  deliveryDestinationPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySchema: Schema<Policy> = s.object<Policy>(
  {
    deliveryDestinationPolicy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
