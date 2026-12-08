import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceLevelObjectiveSchema, type ServiceLevelObjective } from "./service-level-objective.js";

export type GetServiceLevelObjectiveOutput = {
  slo: ServiceLevelObjective;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceLevelObjectiveOutputSchema: Schema<GetServiceLevelObjectiveOutput> =
  s.object<GetServiceLevelObjectiveOutput>(
    {
      slo: serviceLevelObjectiveSchema,
      _keysMap: {
        slo: "Slo",
      },
    },
    { additionalProperties: s.json() },
  );
