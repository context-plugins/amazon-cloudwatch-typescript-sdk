import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compositeSliConfigSchema, type CompositeSliConfig } from "./composite-sli-config.js";
import { dependencyConfigSchema, type DependencyConfig } from "./dependency-config.js";
import {
  evaluationTypeServiceLevelObjectiveSummarySchema,
  type EvaluationTypeServiceLevelObjectiveSummary,
} from "./evaluation-type-service-level-objective-summary.js";
import { metricSourceTypeSchema, type MetricSourceType } from "./metric-source-type.js";
import { metricSourceSchema, type MetricSource } from "./metric-source.js";

export type ServiceLevelObjectiveSummary = {
  /** The ARN of this service level objective. */
  arn: string;
  /** The name of the service level objective. */
  name: string;
  /**
   * This is a string-to-string map. It can include the following fields. Type designates the type
   * of object this service level objective is for. ResourceType specifies the type of the resource.
   * This field is used only when the value of the Type field is Resource or AWS::Resource. Name
   * specifies the name of the object. This is used only if the value of the Type field is Service,
   * RemoteService, or AWS::Service. Identifier identifies the resource objects of this resource.
   * This is used only if the value of the Type field is Resource or AWS::Resource. Environment
   * specifies the location where this objec
   */
  keyAttributes?: Record<string, string>;
  /**
   * If this service level objective is specific to a single operation, this field displays the name
   * of that operation.
   */
  operationName?: string;
  dependencyConfig?: DependencyConfig;
  /**
   * The date and time that this service level objective was created. It is expressed as the number
   * of milliseconds since Jan 1, 1970 00:00:00 UTC.
   */
  createdTime?: string;
  /** Displays whether this is a period-based SLO or a request-based SLO. */
  evaluationType?: EvaluationTypeServiceLevelObjectiveSummary;
  /**
   * Displays the SLI metric source type for this SLO. Supported types are: Service operation
   * Service dependency Service CloudWatch metric AppMonitor Canary
   */
  metricSourceType?: MetricSourceType;
  metricSource?: MetricSource;
  compositeSliConfig?: CompositeSliConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelObjectiveSummarySchema: Schema<ServiceLevelObjectiveSummary> =
  s.object<ServiceLevelObjectiveSummary>(
    {
      arn: s.string(),
      name: s.string(),
      keyAttributes: s.optional(s.record(s.string(), s.string())),
      operationName: s.optional(s.string()),
      dependencyConfig: s.optional(s.lazy(() => dependencyConfigSchema)),
      createdTime: s.optional(s.string()),
      evaluationType: s.optional(s.lazy(() => evaluationTypeServiceLevelObjectiveSummarySchema)),
      metricSourceType: s.optional(s.lazy(() => metricSourceTypeSchema)),
      metricSource: s.optional(s.lazy(() => metricSourceSchema)),
      compositeSliConfig: s.optional(s.lazy(() => compositeSliConfigSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        keyAttributes: "KeyAttributes",
        operationName: "OperationName",
        dependencyConfig: "DependencyConfig",
        createdTime: "CreatedTime",
        evaluationType: "EvaluationType",
        metricSourceType: "MetricSourceType",
        metricSource: "MetricSource",
        compositeSliConfig: "CompositeSliConfig",
      },
    },
    { additionalProperties: s.json() },
  );
