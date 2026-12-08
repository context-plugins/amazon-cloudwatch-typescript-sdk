import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { burnRateConfigurationSchema, type BurnRateConfiguration } from "./burn-rate-configuration.js";
import {
  evaluationTypeServiceLevelObjectiveSummarySchema,
  type EvaluationTypeServiceLevelObjectiveSummary,
} from "./evaluation-type-service-level-objective-summary.js";
import { goalSchema, type Goal } from "./goal.js";
import { metricSourceTypeSchema, type MetricSourceType } from "./metric-source-type.js";
import {
  requestBasedServiceLevelIndicatorSchema,
  type RequestBasedServiceLevelIndicator,
} from "./request-based-service-level-indicator.js";
import { serviceLevelIndicatorSchema, type ServiceLevelIndicator } from "./service-level-indicator.js";

export type ServiceLevelObjective = {
  /** The ARN of this SLO. */
  arn: string;
  /** The name of this SLO. */
  name: string;
  /** The description that you created for this SLO. */
  description?: string;
  /**
   * The date and time that this SLO was created. When used in a raw HTTP Query API, it is formatted
   * as yyyy-MM-dd'T'HH:mm:ss. For example, 2019-07-01T23:59:59.
   */
  createdTime: string;
  /**
   * The time that this SLO was most recently updated. When used in a raw HTTP Query API, it is
   * formatted as yyyy-MM-dd'T'HH:mm:ss. For example, 2019-07-01T23:59:59.
   */
  lastUpdatedTime: string;
  sli?: ServiceLevelIndicator;
  requestBasedSli?: RequestBasedServiceLevelIndicator;
  /** Displays whether this is a period-based SLO or a request-based SLO. */
  evaluationType?: EvaluationTypeServiceLevelObjectiveSummary;
  goal: Goal;
  /**
   * Each object in this array defines the length of the look-back window used to calculate one burn
   * rate metric for this SLO. The burn rate measures how fast the service is consuming the error
   * budget, relative to the attainment goal of the SLO.
   */
  burnRateConfigurations?: BurnRateConfiguration[];
  /**
   * Displays the SLI metric source type for this SLO. Supported types are: Service operation
   * Service dependency Service CloudWatch metric AppMonitor Canary
   */
  metricSourceType?: MetricSourceType;
  /** Indicates whether DevOps Agent will automatically investigate this SLO when it is breached */
  autoInvestigationEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelObjectiveSchema: Schema<ServiceLevelObjective> = s.object<ServiceLevelObjective>(
  {
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    createdTime: s.string(),
    lastUpdatedTime: s.string(),
    sli: s.optional(s.lazy(() => serviceLevelIndicatorSchema)),
    requestBasedSli: s.optional(s.lazy(() => requestBasedServiceLevelIndicatorSchema)),
    evaluationType: s.optional(s.lazy(() => evaluationTypeServiceLevelObjectiveSummarySchema)),
    goal: goalSchema,
    burnRateConfigurations: s.optional(s.array(s.lazy(() => burnRateConfigurationSchema))),
    metricSourceType: s.optional(s.lazy(() => metricSourceTypeSchema)),
    autoInvestigationEnabled: s.optional(s.boolean()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      description: "Description",
      createdTime: "CreatedTime",
      lastUpdatedTime: "LastUpdatedTime",
      sli: "Sli",
      requestBasedSli: "RequestBasedSli",
      evaluationType: "EvaluationType",
      goal: "Goal",
      burnRateConfigurations: "BurnRateConfigurations",
      metricSourceType: "MetricSourceType",
      autoInvestigationEnabled: "AutoInvestigationEnabled",
    },
  },
  { additionalProperties: s.json() },
);
