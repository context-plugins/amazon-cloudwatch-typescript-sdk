import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outputFormatMetricStreamEntrySchema,
  type OutputFormatMetricStreamEntry,
} from "./output-format-metric-stream-entry.js";

export type MetricStreamEntry = {
  /** The ARN of the metric stream. */
  arn?: string;
  /** The date that the metric stream was originally created. */
  creationDate?: Date;
  /** The date that the configuration of this metric stream was most recently updated. */
  lastUpdateDate?: Date;
  /** The name of the metric stream. */
  name?: string;
  /** The ARN of the Kinesis Firehose devlivery stream that is used for this metric stream. */
  firehoseArn?: string;
  /** The current state of this stream. Valid values are running and stopped. */
  state?: string;
  /**
   * The output format of this metric stream. Valid values are json, opentelemetry1.0, and
   * opentelemetry0.7.
   */
  outputFormat?: OutputFormatMetricStreamEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricStreamEntrySchema: Schema<MetricStreamEntry> = s.object<MetricStreamEntry>(
  {
    arn: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastUpdateDate: s.optional(s.dateTime()),
    name: s.optional(s.string()),
    firehoseArn: s.optional(s.string()),
    state: s.optional(s.string()),
    outputFormat: s.optional(s.lazy(() => outputFormatMetricStreamEntrySchema)),
    _keysMap: {
      arn: "Arn",
      creationDate: "CreationDate",
      lastUpdateDate: "LastUpdateDate",
      name: "Name",
      firehoseArn: "FirehoseArn",
      state: "State",
      outputFormat: "OutputFormat",
    },
  },
  { additionalProperties: s.json() },
);
