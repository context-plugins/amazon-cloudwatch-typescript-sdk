import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricReferenceSchema, type MetricReference } from "./metric-reference.js";

export type ServiceDependent = {
  /**
   * If the invoked entity is an operation on an entity, the name of that dependent operation is
   * displayed here.
   */
  operationName?: string;
  /**
   * This is a string-to-string map. It can include the following fields. Type designates the type
   * of object this is. ResourceType specifies the type of the resource. This field is used only
   * when the value of the Type field is Resource or AWS::Resource. Name specifies the name of the
   * object. This is used only if the value of the Type field is Service, RemoteService, or
   * AWS::Service. Identifier identifies the resource objects of this resource. This is used only if
   * the value of the Type field is Resource or AWS::Resource. Environment specifies the location
   * where this object is hosted, or what it belo
   */
  dependentKeyAttributes: Record<string, string>;
  /**
   * If the dependent invoker was a service that invoked it from an operation, the name of that
   * dependent operation is displayed here.
   */
  dependentOperationName?: string;
  /**
   * An array of structures that each contain information about one metric associated with this
   * service dependent that was discovered by Application Signals.
   */
  metricReferences: MetricReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDependentSchema: Schema<ServiceDependent> = s.object<ServiceDependent>(
  {
    operationName: s.optional(s.string()),
    dependentKeyAttributes: s.record(s.string(), s.string()),
    dependentOperationName: s.optional(s.string()),
    metricReferences: s.array(s.lazy(() => metricReferenceSchema)),
    _keysMap: {
      operationName: "OperationName",
      dependentKeyAttributes: "DependentKeyAttributes",
      dependentOperationName: "DependentOperationName",
      metricReferences: "MetricReferences",
    },
  },
  { additionalProperties: s.json() },
);
