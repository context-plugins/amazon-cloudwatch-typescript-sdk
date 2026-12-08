import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchResourceConfigSchema,
  type OpenSearchResourceConfig,
} from "./open-search-resource-config.js";

/** Exactly one member is set. */
export type ResourceConfig = {
  openSearchResourceConfig?: OpenSearchResourceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceConfigSchema: Schema<ResourceConfig> = s.object<ResourceConfig>(
  {
    openSearchResourceConfig: s.optional(s.lazy(() => openSearchResourceConfigSchema)),
  },
  { additionalProperties: s.json() },
);
