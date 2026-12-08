import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { burnRateConfigurationSchema, type BurnRateConfiguration } from "./burn-rate-configuration.js";
import { goalSchema, type Goal } from "./goal.js";
import {
  requestBasedServiceLevelIndicatorConfigSchema,
  type RequestBasedServiceLevelIndicatorConfig,
} from "./request-based-service-level-indicator-config.js";
import {
  serviceLevelIndicatorConfigSchema,
  type ServiceLevelIndicatorConfig,
} from "./service-level-indicator-config.js";

export type SloRequestUpdateServiceLevelObjective = {
  /** An optional description for the SLO. */
  description?: string;
  sliConfig?: ServiceLevelIndicatorConfig;
  requestBasedSliConfig?: RequestBasedServiceLevelIndicatorConfig;
  goal?: Goal;
  /**
   * Use this array to create burn rates for this SLO. Each burn rate is a metric that indicates how
   * fast the service is consuming the error budget, relative to the attainment goal of the SLO.
   */
  burnRateConfigurations?: BurnRateConfiguration[];
  /** Indicates whether DevOps Agent will automatically investigate this SLO when it is breached */
  autoInvestigationEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sloRequestUpdateServiceLevelObjectiveSchema: Schema<SloRequestUpdateServiceLevelObjective> =
  s.object<SloRequestUpdateServiceLevelObjective>(
    {
      description: s.optional(s.string()),
      sliConfig: s.optional(s.lazy(() => serviceLevelIndicatorConfigSchema)),
      requestBasedSliConfig: s.optional(s.lazy(() => requestBasedServiceLevelIndicatorConfigSchema)),
      goal: s.optional(s.lazy(() => goalSchema)),
      burnRateConfigurations: s.optional(s.array(s.lazy(() => burnRateConfigurationSchema))),
      autoInvestigationEnabled: s.optional(s.boolean()),
      _keysMap: {
        description: "Description",
        sliConfig: "SliConfig",
        requestBasedSliConfig: "RequestBasedSliConfig",
        goal: "Goal",
        burnRateConfigurations: "BurnRateConfigurations",
        autoInvestigationEnabled: "AutoInvestigationEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
