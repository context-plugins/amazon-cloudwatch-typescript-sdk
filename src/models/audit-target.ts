import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditTargetEntitySchema, type AuditTargetEntity } from "./audit-target-entity.js";

export type AuditTarget = {
  /** The type of entity being audited, such as service, SLO, service_operation, or canary. */
  type: string;
  /** Exactly one member is set. */
  data: AuditTargetEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditTargetSchema: Schema<AuditTarget> = s.object<AuditTarget>(
  {
    type: s.string(),
    data: auditTargetEntitySchema,
    _keysMap: {
      type: "Type",
      data: "Data",
    },
  },
  { additionalProperties: s.json() },
);
