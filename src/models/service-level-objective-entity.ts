import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLevelObjectiveEntity = {
  /** The name of the service level objective. */
  sloName?: string;
  /**
   * The ARN of the service level objective. The SLO must be provided with ARN for cross-account
   * access.
   */
  sloArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelObjectiveEntitySchema: Schema<ServiceLevelObjectiveEntity> =
  s.object<ServiceLevelObjectiveEntity>(
    {
      sloName: s.optional(s.string()),
      sloArn: s.optional(s.string()),
      _keysMap: {
        sloName: "SloName",
        sloArn: "SloArn",
      },
    },
    { additionalProperties: s.json() },
  );
