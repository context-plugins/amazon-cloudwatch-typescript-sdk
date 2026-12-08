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
import { tagSchema, type Tag } from "./tag.js";

export type SloRequest = {
  /** A name for this SLO. */
  name: string;
  /** An optional description for this SLO. */
  description?: string;
  sliConfig?: ServiceLevelIndicatorConfig;
  requestBasedSliConfig?: RequestBasedServiceLevelIndicatorConfig;
  goal?: Goal;
  /**
   * A list of key-value pairs to associate with the SLO. You can associate as many as 50 tags with
   * an SLO. To be able to associate tags with the SLO when you create the SLO, you must have the
   * cloudwatch:TagResource permission. Tags can help you organize and categorize your resources.
   * You can also use them to scope user permissions by granting a user permission to access or
   * change only resources with certain tag values.
   */
  tags?: Tag[];
  /**
   * Use this array to create burn rates for this SLO. Each burn rate is a metric that indicates how
   * fast the service is consuming the error budget, relative to the attainment goal of the SLO.
   */
  burnRateConfigurations?: BurnRateConfiguration[];
  /**
   * Set this to true to create a recommended SLO out of the box. When set to true, you don't need
   * to specify the MetricThreshold or ComparisonOperator in the SliConfig or RequestBasedSliConfig.
   * The default value is false. This is supported for SLOs on a service, service operation, or a
   * dependency.
   */
  createRecommendedSlo?: boolean;
  /** Indicates whether DevOps Agent will automatically investigate this SLO when it is breached */
  autoInvestigationEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sloRequestSchema: Schema<SloRequest> = s.object<SloRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    sliConfig: s.optional(s.lazy(() => serviceLevelIndicatorConfigSchema)),
    requestBasedSliConfig: s.optional(s.lazy(() => requestBasedServiceLevelIndicatorConfigSchema)),
    goal: s.optional(s.lazy(() => goalSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    burnRateConfigurations: s.optional(s.array(s.lazy(() => burnRateConfigurationSchema))),
    createRecommendedSlo: s.optional(s.boolean()),
    autoInvestigationEnabled: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      description: "Description",
      sliConfig: "SliConfig",
      requestBasedSliConfig: "RequestBasedSliConfig",
      goal: "Goal",
      tags: "Tags",
      burnRateConfigurations: "BurnRateConfigurations",
      createRecommendedSlo: "CreateRecommendedSlo",
      autoInvestigationEnabled: "AutoInvestigationEnabled",
    },
  },
  { additionalProperties: s.json() },
);
