import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oTelEnrichmentMetricSelectorSchema,
  type OTelEnrichmentMetricSelector,
} from "./otel-enrichment-metric-selector.js";

export type StartOTelEnrichmentInput = {
  /**
   * The metric namespaces, and the metric names, to enrich. If this parameter is omitted, every
   * namespace that Amazon CloudWatch supports for enrichment is in scope. A maximum of 100 filters
   * is allowed across IncludeFilters and ExcludeFilters combined.
   */
  includeFilters?: OTelEnrichmentMetricSelector[];
  /**
   * The metric namespaces, and the metric names, to leave unenriched. If this parameter is omitted,
   * nothing is excluded. Amazon CloudWatch applies ExcludeFilters after IncludeFilters, so a metric
   * that both parameters match is not enriched. A maximum of 100 filters is allowed across
   * IncludeFilters and ExcludeFilters combined.
   */
  excludeFilters?: OTelEnrichmentMetricSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOTelEnrichmentInputSchema: Schema<StartOTelEnrichmentInput> =
  s.object<StartOTelEnrichmentInput>(
    {
      includeFilters: s.optional(s.array(s.lazy(() => oTelEnrichmentMetricSelectorSchema))),
      excludeFilters: s.optional(s.array(s.lazy(() => oTelEnrichmentMetricSelectorSchema))),
      _keysMap: {
        includeFilters: "IncludeFilters",
        excludeFilters: "ExcludeFilters",
      },
    },
    { additionalProperties: s.json() },
  );
