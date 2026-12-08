import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricReferenceSchema, type MetricReference } from "./metric-reference.js";

export type ServiceOperation = {
  /** The name of the operation, discovered by Application Signals. */
  name: string;
  /**
   * An array of structures that each contain information about one metric associated with this
   * service operation that was discovered by Application Signals.
   */
  metricReferences: MetricReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceOperationSchema: Schema<ServiceOperation> = s.object<ServiceOperation>(
  {
    name: s.string(),
    metricReferences: s.array(s.lazy(() => metricReferenceSchema)),
    _keysMap: {
      name: "Name",
      metricReferences: "MetricReferences",
    },
  },
  { additionalProperties: s.json() },
);
