import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canaryEntitySchema, type CanaryEntity } from "./canary-entity.js";
import { serviceEntitySchema, type ServiceEntity } from "./service-entity.js";
import {
  serviceLevelObjectiveEntitySchema,
  type ServiceLevelObjectiveEntity,
} from "./service-level-objective-entity.js";
import { serviceOperationEntitySchema, type ServiceOperationEntity } from "./service-operation-entity.js";

/** Exactly one member is set. */
export type AuditTargetEntity = {
  service?: ServiceEntity;
  slo?: ServiceLevelObjectiveEntity;
  serviceOperation?: ServiceOperationEntity;
  canary?: CanaryEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditTargetEntitySchema: Schema<AuditTargetEntity> = s.object<AuditTargetEntity>(
  {
    service: s.optional(s.lazy(() => serviceEntitySchema)),
    slo: s.optional(s.lazy(() => serviceLevelObjectiveEntitySchema)),
    serviceOperation: s.optional(s.lazy(() => serviceOperationEntitySchema)),
    canary: s.optional(s.lazy(() => canaryEntitySchema)),
    _keysMap: {
      service: "Service",
      slo: "Slo",
      serviceOperation: "ServiceOperation",
      canary: "Canary",
    },
  },
  { additionalProperties: s.json() },
);
