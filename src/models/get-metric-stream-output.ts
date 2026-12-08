import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricStreamFilterSchema, type MetricStreamFilter } from "./metric-stream-filter.js";
import {
  metricStreamStatisticsConfigurationSchema,
  type MetricStreamStatisticsConfiguration,
} from "./metric-stream-statistics-configuration.js";
import {
  outputFormatAmazonCloudWatchMetricStreamApiSchema,
  type OutputFormatAmazonCloudWatchMetricStreamApi,
} from "./output-format-amazon-cloud-watch-metric-stream-api.js";

export type GetMetricStreamOutput = {
  /** The ARN of the metric stream. */
  arn?: string;
  /** The name of the metric stream. */
  name?: string;
  /**
   * If this array of metric namespaces is present, then these namespaces are the only metric
   * namespaces that are streamed by this metric stream.
   */
  includeFilters?: MetricStreamFilter[];
  /**
   * If this array of metric namespaces is present, then these namespaces are the only metric
   * namespaces that are not streamed by this metric stream. In this case, all other metric
   * namespaces in the account are streamed by this metric stream.
   */
  excludeFilters?: MetricStreamFilter[];
  /**
   * The ARN of the Amazon Kinesis Data Firehose delivery stream that is used by this metric stream.
   */
  firehoseArn?: string;
  /** The ARN of the IAM role that is used by this metric stream. */
  roleArn?: string;
  /** The state of the metric stream. The possible values are running and stopped. */
  state?: string;
  /** The date that the metric stream was created. */
  creationDate?: Date;
  /** The date of the most recent update to the metric stream's configuration. */
  lastUpdateDate?: Date;
  /**
   * The output format for the stream. Valid values are json, opentelemetry1.0, and
   * opentelemetry0.7. For more information about metric stream output formats, see Metric streams
   * output formats.
   */
  outputFormat?: OutputFormatAmazonCloudWatchMetricStreamApi;
  /**
   * Each entry in this array displays information about one or more metrics that include additional
   * statistics in the metric stream. For more information about the additional statistics, see
   * CloudWatch statistics definitions.
   */
  statisticsConfigurations?: MetricStreamStatisticsConfiguration[];
  /**
   * If this is true and this metric stream is in a monitoring account, then the stream includes
   * metrics from source accounts that the monitoring account is linked to.
   */
  includeLinkedAccountsMetrics?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricStreamOutputSchema: Schema<GetMetricStreamOutput> = s.object<GetMetricStreamOutput>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    includeFilters: s.optional(s.array(s.lazy(() => metricStreamFilterSchema))),
    excludeFilters: s.optional(s.array(s.lazy(() => metricStreamFilterSchema))),
    firehoseArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    state: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastUpdateDate: s.optional(s.dateTime()),
    outputFormat: s.optional(s.lazy(() => outputFormatAmazonCloudWatchMetricStreamApiSchema)),
    statisticsConfigurations: s.optional(s.array(s.lazy(() => metricStreamStatisticsConfigurationSchema))),
    includeLinkedAccountsMetrics: s.optional(s.boolean()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      includeFilters: "IncludeFilters",
      excludeFilters: "ExcludeFilters",
      firehoseArn: "FirehoseArn",
      roleArn: "RoleArn",
      state: "State",
      creationDate: "CreationDate",
      lastUpdateDate: "LastUpdateDate",
      outputFormat: "OutputFormat",
      statisticsConfigurations: "StatisticsConfigurations",
      includeLinkedAccountsMetrics: "IncludeLinkedAccountsMetrics",
    },
  },
  { additionalProperties: s.json() },
);
