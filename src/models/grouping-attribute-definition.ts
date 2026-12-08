import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupingAttributeDefinition = {
  /**
   * The friendly name for this grouping attribute, such as BusinessUnit or Environment. This name
   * is used to identify the grouping in the console and APIs.
   */
  groupingName: string;
  /**
   * An array of source keys used to derive the grouping attribute value from telemetry data, Amazon
   * Web Services tags, or other sources. For example, ["business_unit", "team"] would look for
   * values in those fields.
   */
  groupingSourceKeys?: string[];
  /**
   * The default value to use for this grouping attribute when no value can be derived from the
   * source keys. This ensures all services have a grouping value even if the source data is
   * missing.
   */
  defaultGroupingValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupingAttributeDefinitionSchema: Schema<GroupingAttributeDefinition> =
  s.object<GroupingAttributeDefinition>(
    {
      groupingName: s.string(),
      groupingSourceKeys: s.optional(s.array(s.string())),
      defaultGroupingValue: s.optional(s.string()),
      _keysMap: {
        groupingName: "GroupingName",
        groupingSourceKeys: "GroupingSourceKeys",
        defaultGroupingValue: "DefaultGroupingValue",
      },
    },
    { additionalProperties: s.json() },
  );
