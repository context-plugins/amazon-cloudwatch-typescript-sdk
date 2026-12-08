import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalySchema, type Anomaly } from "./anomaly.js";

export type ListAnomaliesResponse = {
  /**
   * An array of structures, where each structure contains information about one anomaly that a log
   * anomaly detector has found.
   */
  anomalies?: Anomaly[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnomaliesResponseSchema: Schema<ListAnomaliesResponse> = s.object<ListAnomaliesResponse>(
  {
    anomalies: s.optional(s.array(s.lazy(() => anomalySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
