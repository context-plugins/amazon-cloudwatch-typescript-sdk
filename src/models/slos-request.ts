import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependencyConfigSchema, type DependencyConfig } from "./dependency-config.js";
import {
  metricSourceTypeSlosRequestSchema,
  type MetricSourceTypeSlosRequest,
} from "./metric-source-type-slos-request.js";
import { metricSourceSchema, type MetricSource } from "./metric-source.js";

export type SlosRequest = {
  /**
   * You can use this optional field to specify which services you want to retrieve SLO information
   * for. This is a string-to-string map. It can include the following fields. Type designates the
   * type of object this is. ResourceType specifies the type of the resource. This field is used
   * only when the value of the Type field is Resource or AWS::Resource. Name specifies the name of
   * the object. This is used only if the value of the Type field is Service, RemoteService, or
   * AWS::Service. Identifier identifies the resource objects of this resource. This is used only if
   * the value of the Type field is Resour
   */
  keyAttributes?: Record<string, string>;
  dependencyConfig?: DependencyConfig;
  /**
   * Use this optional field to only include SLOs with the specified metric source types in the
   * output. Supported types are: Service operation Service dependency Service CloudWatch metric
   * AppMonitor Canary
   */
  metricSourceTypes?: MetricSourceTypeSlosRequest[];
  metricSource?: MetricSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slosRequestSchema: Schema<SlosRequest> = s.object<SlosRequest>(
  {
    keyAttributes: s.optional(s.record(s.string(), s.string())),
    dependencyConfig: s.optional(s.lazy(() => dependencyConfigSchema)),
    metricSourceTypes: s.optional(s.array(s.lazy(() => metricSourceTypeSlosRequestSchema))),
    metricSource: s.optional(s.lazy(() => metricSourceSchema)),
    _keysMap: {
      keyAttributes: "KeyAttributes",
      dependencyConfig: "DependencyConfig",
      metricSourceTypes: "MetricSourceTypes",
      metricSource: "MetricSource",
    },
  },
  { additionalProperties: s.json() },
);
