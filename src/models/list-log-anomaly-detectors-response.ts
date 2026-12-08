import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logsAnomalyDetectorSchema, type LogsAnomalyDetector } from "./logs-anomaly-detector.js";

export type ListLogAnomalyDetectorsResponse = {
  /**
   * An array of structures, where each structure in the array contains information about one
   * anomaly detector.
   */
  anomalyDetectors?: LogsAnomalyDetector[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogAnomalyDetectorsResponseSchema: Schema<ListLogAnomalyDetectorsResponse> =
  s.object<ListLogAnomalyDetectorsResponse>(
    {
      anomalyDetectors: s.optional(s.array(s.lazy(() => logsAnomalyDetectorSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
