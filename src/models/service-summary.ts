import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricReferenceSchema, type MetricReference } from "./metric-reference.js";
import { serviceGroupSchema, type ServiceGroup } from "./service-group.js";

export type ServiceSummary = {
  /**
   * This is a string-to-string map that help identify the objects discovered by Application
   * Signals. It can include the following fields. Type designates the type of object this is.
   * ResourceType specifies the type of the resource. This field is used only when the value of the
   * Type field is Resource or AWS::Resource. Name specifies the name of the object. This is used
   * only if the value of the Type field is Service, RemoteService, or AWS::Service. Identifier
   * identifies the resource objects of this resource. This is used only if the value of the Type
   * field is Resource or AWS::Resource. Environment sp
   */
  keyAttributes: Record<string, string>;
  /**
   * This structure contains one or more string-to-string maps that help identify this service. It
   * can include platform attributes, application attributes, and telemetry attributes. Platform
   * attributes contain information the service's platform. PlatformType defines the hosted-in
   * platform. EKS.Cluster is the name of the Amazon EKS cluster. K8s.Cluster is the name of the
   * self-hosted Kubernetes cluster. K8s.Namespace is the name of the Kubernetes namespace in either
   * Amazon EKS or Kubernetes clusters. K8s.Workload is the name of the Kubernetes workload in
   * either Amazon EKS or Kubernetes clusters. K8s.
   */
  attributeMaps?: string[];
  /**
   * An array of structures that each contain information about one metric associated with this
   * service.
   */
  metricReferences: MetricReference[];
  /**
   * An array of service groups that this service belongs to, based on the configured grouping
   * attributes.
   */
  serviceGroups?: ServiceGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSummarySchema: Schema<ServiceSummary> = s.object<ServiceSummary>(
  {
    keyAttributes: s.record(s.string(), s.string()),
    attributeMaps: s.optional(s.array(s.string())),
    metricReferences: s.array(s.lazy(() => metricReferenceSchema)),
    serviceGroups: s.optional(s.array(s.lazy(() => serviceGroupSchema))),
    _keysMap: {
      keyAttributes: "KeyAttributes",
      attributeMaps: "AttributeMaps",
      metricReferences: "MetricReferences",
      serviceGroups: "ServiceGroups",
    },
  },
  { additionalProperties: s.json() },
);
