import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyDetectorSchema, type AnomalyDetector } from "./anomaly-detector.js";

export type DescribeAnomalyDetectorsOutput = {
  /** The list of anomaly detection models returned by the operation. */
  anomalyDetectors?: AnomalyDetector[];
  /** A token that you can use in a subsequent operation to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAnomalyDetectorsOutputSchema: Schema<DescribeAnomalyDetectorsOutput> =
  s.object<DescribeAnomalyDetectorsOutput>(
    {
      anomalyDetectors: s.optional(s.array(s.lazy(() => anomalyDetectorSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        anomalyDetectors: "AnomalyDetectors",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
