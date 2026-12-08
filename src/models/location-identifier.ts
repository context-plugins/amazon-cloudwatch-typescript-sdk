import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeLocationSchema, type CodeLocation } from "./code-location.js";

/** Exactly one member is set. */
export type LocationIdentifier = {
  codeLocation?: CodeLocation;
  /** The pre-computed location hash (16-character hex string) */
  locationHash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationIdentifierSchema: Schema<LocationIdentifier> = s.object<LocationIdentifier>(
  {
    codeLocation: s.optional(s.lazy(() => codeLocationSchema)),
    locationHash: s.optional(s.string()),
    _keysMap: {
      codeLocation: "CodeLocation",
      locationHash: "LocationHash",
    },
  },
  { additionalProperties: s.json() },
);
