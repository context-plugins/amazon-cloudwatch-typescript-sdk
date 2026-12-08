import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySchema, type Entity } from "./entity.js";
import { metricDatumSchema, type MetricDatum } from "./metric-datum.js";

export type EntityMetricData = {
  entity?: Entity;
  /** The metric data. */
  metricData?: MetricDatum[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityMetricDataSchema: Schema<EntityMetricData> = s.object<EntityMetricData>(
  {
    entity: s.optional(s.lazy(() => entitySchema)),
    metricData: s.optional(s.array(s.lazy(() => metricDatumSchema))),
    _keysMap: {
      entity: "Entity",
      metricData: "MetricData",
    },
  },
  { additionalProperties: s.json() },
);
