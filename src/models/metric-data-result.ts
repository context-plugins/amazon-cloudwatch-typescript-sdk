import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageDataSchema, type MessageData } from "./message-data.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type MetricDataResult = {
  /** The short name you specified to represent this metric. */
  id?: string;
  /** The human-readable label associated with the data. */
  label?: string;
  /**
   * The timestamps for the data points, formatted in Unix timestamp format. The number of
   * timestamps always matches the number of values and the value for Timestamps[x] is Values[x].
   */
  timestamps?: Date[];
  /**
   * The data points for the metric corresponding to Timestamps. The number of values always matches
   * the number of timestamps and the timestamp for Values[x] is Timestamps[x].
   */
  values?: number[];
  /**
   * The status of the returned data. Complete indicates that all data points in the requested time
   * range were returned. PartialData means that an incomplete set of data points were returned. You
   * can use the NextToken value that was returned and repeat your request to get more data points.
   * NextToken is not returned if you are performing a math expression. InternalError indicates that
   * an error occurred. Retry your request using NextToken, if present.
   */
  statusCode?: StatusCode;
  /** A list of messages with additional information about the data returned. */
  messages?: MessageData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDataResultSchema: Schema<MetricDataResult> = s.object<MetricDataResult>(
  {
    id: s.optional(s.string()),
    label: s.optional(s.string()),
    timestamps: s.optional(s.array(s.dateTime())),
    values: s.optional(s.array(s.float64())),
    statusCode: s.optional(s.lazy(() => statusCodeSchema)),
    messages: s.optional(s.array(s.lazy(() => messageDataSchema))),
    _keysMap: {
      id: "Id",
      label: "Label",
      timestamps: "Timestamps",
      values: "Values",
      statusCode: "StatusCode",
      messages: "Messages",
    },
  },
  { additionalProperties: s.json() },
);
