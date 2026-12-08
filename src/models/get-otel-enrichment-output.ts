import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oTelEnrichmentMetricSelectorSchema,
  type OTelEnrichmentMetricSelector,
} from "./otel-enrichment-metric-selector.js";
import {
  statusAmazonCloudWatchOTelEnrichmentApiSchema,
  type StatusAmazonCloudWatchOTelEnrichmentApi,
} from "./status-amazon-cloud-watch-otel-enrichment-api.js";

export type GetOTelEnrichmentOutput = {
  /**
   * The status of OTel enrichment for the account. Valid values are Running (enrichment is enabled)
   * and Stopped (enrichment is disabled).
   */
  status: StatusAmazonCloudWatchOTelEnrichmentApi;
  /**
   * The metric namespaces, and the metric names, that are enriched. This parameter is omitted when
   * enrichment is stopped, and when enrichment is running with no include filters, which means that
   * every supported namespace is in scope.
   */
  includeFilters?: OTelEnrichmentMetricSelector[];
  /**
   * The metric namespaces, and the metric names, that are left unenriched. This parameter is
   * omitted when enrichment is stopped, and when enrichment is running with no exclude filters,
   * which means that nothing is excluded.
   */
  excludeFilters?: OTelEnrichmentMetricSelector[];
  /**
   * The date and time that enrichment started for the account. This parameter is omitted when
   * enrichment is stopped.
   */
  createdAt?: Date;
  /** The date and time that the enrichment configuration for the account was last stored. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOTelEnrichmentOutputSchema: Schema<GetOTelEnrichmentOutput> =
  s.object<GetOTelEnrichmentOutput>(
    {
      status: statusAmazonCloudWatchOTelEnrichmentApiSchema,
      includeFilters: s.optional(s.array(s.lazy(() => oTelEnrichmentMetricSelectorSchema))),
      excludeFilters: s.optional(s.array(s.lazy(() => oTelEnrichmentMetricSelectorSchema))),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        includeFilters: "IncludeFilters",
        excludeFilters: "ExcludeFilters",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
