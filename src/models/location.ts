import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeLocationSchema, type CodeLocation } from "./code-location.js";

/** Exactly one member is set. */
export type Location = {
  codeLocation?: CodeLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    codeLocation: s.optional(s.lazy(() => codeLocationSchema)),
    _keysMap: {
      codeLocation: "CodeLocation",
    },
  },
  { additionalProperties: s.json() },
);
