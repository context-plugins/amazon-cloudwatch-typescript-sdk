import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oTelEnrichmentMetricSelectorSchema,
  type OTelEnrichmentMetricSelector,
} from "./otel-enrichment-metric-selector.js";

export type StartOTelEnrichmentOutput = {
  /** The include filters that are stored for the account. */
  includeFilters?: OTelEnrichmentMetricSelector[];
  /** The exclude filters that are stored for the account. */
  excludeFilters?: OTelEnrichmentMetricSelector[];
  /** The date and time that enrichment started for the account. */
  createdAt?: Date;
  /** The date and time that the enrichment configuration for the account was last stored. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOTelEnrichmentOutputSchema: Schema<StartOTelEnrichmentOutput> =
  s.object<StartOTelEnrichmentOutput>(
    {
      includeFilters: s.optional(s.array(s.lazy(() => oTelEnrichmentMetricSelectorSchema))),
      excludeFilters: s.optional(s.array(s.lazy(() => oTelEnrichmentMetricSelectorSchema))),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      _keysMap: {
        includeFilters: "IncludeFilters",
        excludeFilters: "ExcludeFilters",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
