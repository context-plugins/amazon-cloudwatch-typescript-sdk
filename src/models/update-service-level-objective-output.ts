import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceLevelObjectiveSchema, type ServiceLevelObjective } from "./service-level-objective.js";

export type UpdateServiceLevelObjectiveOutput = {
  slo: ServiceLevelObjective;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceLevelObjectiveOutputSchema: Schema<UpdateServiceLevelObjectiveOutput> =
  s.object<UpdateServiceLevelObjectiveOutput>(
    {
      slo: serviceLevelObjectiveSchema,
      _keysMap: {
        slo: "Slo",
      },
    },
    { additionalProperties: s.json() },
  );
