import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricDefinition = {
  /** The ID of this metric definition. */
  metricDefinitionId: string;
  /** The name of the metric that is defined in this structure. */
  name: string;
  /** The field within the event object that the metric value is sourced from. */
  valueKey?: string;
  /**
   * Use this field only if you are sending this metric to CloudWatch. It defines the CloudWatch
   * metric unit that this metric is measured in.
   */
  unitLabel?: string;
  /**
   * This field is a map of field paths to dimension names. It defines the dimensions to associate
   * with this metric in CloudWatch The value of this field is used only if the metric destination
   * is CloudWatch. If the metric destination is Evidently, the value of DimensionKeys is ignored.
   */
  dimensionKeys?: Record<string, string>;
  /**
   * The pattern that defines the metric. RUM checks events that happen in a user's session against
   * the pattern, and events that match the pattern are sent to the metric destination. If the
   * metrics destination is CloudWatch and the event also matches a value in DimensionKeys, then the
   * metric is published with the specified dimensions.
   */
  eventPattern?: string;
  /**
   * If this metric definition is for a custom metric instead of an extended metric, this field
   * displays the metric namespace that the custom metric is published to.
   */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDefinitionSchema: Schema<MetricDefinition> = s.object<MetricDefinition>(
  {
    metricDefinitionId: s.string(),
    name: s.string(),
    valueKey: s.optional(s.string()),
    unitLabel: s.optional(s.string()),
    dimensionKeys: s.optional(s.record(s.string(), s.string())),
    eventPattern: s.optional(s.string()),
    namespace: s.optional(s.string()),
    _keysMap: {
      metricDefinitionId: "MetricDefinitionId",
      name: "Name",
      valueKey: "ValueKey",
      unitLabel: "UnitLabel",
      dimensionKeys: "DimensionKeys",
      eventPattern: "EventPattern",
      namespace: "Namespace",
    },
  },
  { additionalProperties: s.json() },
);
