import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceEntitySchema, type ServiceEntity } from "./service-entity.js";

export type ServiceOperationEntity = {
  service?: ServiceEntity;
  /** The name of the operation. */
  operation?: string;
  /** The type of metric associated with this service operation. */
  metricType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceOperationEntitySchema: Schema<ServiceOperationEntity> = s.object<ServiceOperationEntity>(
  {
    service: s.optional(s.lazy(() => serviceEntitySchema)),
    operation: s.optional(s.string()),
    metricType: s.optional(s.string()),
    _keysMap: {
      service: "Service",
      operation: "Operation",
      metricType: "MetricType",
    },
  },
  { additionalProperties: s.json() },
);
