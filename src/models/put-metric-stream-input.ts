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
import { tagSchema, type Tag } from "./tag.js";

export type PutMetricStreamInput = {
  /**
   * If you are creating a new metric stream, this is the name for the new stream. The name must be
   * different than the names of other metric streams in this account and Region. If you are
   * updating a metric stream, specify the name of that stream here. Valid characters are A-Z, a-z,
   * 0-9, "-" and "_".
   */
  name: string;
  /**
   * If you specify this parameter, the stream sends only the metrics from the metric namespaces
   * that you specify here. You cannot include IncludeFilters and ExcludeFilters in the same
   * operation.
   */
  includeFilters?: MetricStreamFilter[];
  /**
   * If you specify this parameter, the stream sends metrics from all metric namespaces except for
   * the namespaces that you specify here. You cannot include ExcludeFilters and IncludeFilters in
   * the same operation.
   */
  excludeFilters?: MetricStreamFilter[];
  /**
   * The ARN of the Amazon Kinesis Data Firehose delivery stream to use for this metric stream. This
   * Amazon Kinesis Data Firehose delivery stream must already exist and must be in the same account
   * as the metric stream.
   */
  firehoseArn: string;
  /**
   * The ARN of an IAM role that this metric stream will use to access Amazon Kinesis Data Firehose
   * resources. This IAM role must already exist and must be in the same account as the metric
   * stream. This IAM role must include the following permissions: firehose:PutRecord
   * firehose:PutRecordBatch
   */
  roleArn: string;
  /**
   * The output format for the stream. Valid values are json, opentelemetry1.0, and
   * opentelemetry0.7. For more information about metric stream output formats, see Metric streams
   * output formats.
   */
  outputFormat: OutputFormatAmazonCloudWatchMetricStreamApi;
  /**
   * A list of key-value pairs to associate with the metric stream. You can associate as many as 50
   * tags with a metric stream. Tags can help you organize and categorize your resources. You can
   * also use them to scope user permissions by granting a user permission to access or change only
   * resources with certain tag values. You can use this parameter only when you are creating a new
   * metric stream. If you are using this operation to update an existing metric stream, any tags
   * you specify in this parameter are ignored. To change the tags of an existing metric stream, use
   * TagResource or UntagResource.
   */
  tags?: Tag[];
  /**
   * By default, a metric stream always sends the MAX, MIN, SUM, and SAMPLECOUNT statistics for each
   * metric that is streamed. You can use this parameter to have the metric stream also send
   * additional statistics in the stream. This array can have up to 100 members. For each entry in
   * this array, you specify one or more metrics and the list of additional statistics to stream for
   * those metrics. The additional statistics that you can stream depend on the stream's
   * OutputFormat. If the OutputFormat is json, you can stream any additional statistic that is
   * supported by CloudWatch, listed in CloudWatch stati
   */
  statisticsConfigurations?: MetricStreamStatisticsConfiguration[];
  /**
   * If you are creating a metric stream in a monitoring account, specify true to include metrics
   * from source accounts in the metric stream.
   */
  includeLinkedAccountsMetrics?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putMetricStreamInputSchema: Schema<PutMetricStreamInput> = s.object<PutMetricStreamInput>(
  {
    name: s.string(),
    includeFilters: s.optional(s.array(s.lazy(() => metricStreamFilterSchema))),
    excludeFilters: s.optional(s.array(s.lazy(() => metricStreamFilterSchema))),
    firehoseArn: s.string(),
    roleArn: s.string(),
    outputFormat: outputFormatAmazonCloudWatchMetricStreamApiSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    statisticsConfigurations: s.optional(s.array(s.lazy(() => metricStreamStatisticsConfigurationSchema))),
    includeLinkedAccountsMetrics: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      includeFilters: "IncludeFilters",
      excludeFilters: "ExcludeFilters",
      firehoseArn: "FirehoseArn",
      roleArn: "RoleArn",
      outputFormat: "OutputFormat",
      tags: "Tags",
      statisticsConfigurations: "StatisticsConfigurations",
      includeLinkedAccountsMetrics: "IncludeLinkedAccountsMetrics",
    },
  },
  { additionalProperties: s.json() },
);
