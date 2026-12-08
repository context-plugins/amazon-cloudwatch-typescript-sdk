import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupingConfigurationSchema, type GroupingConfiguration } from "./grouping-configuration.js";

export type PutGroupingConfigurationOutput = {
  groupingConfiguration: GroupingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putGroupingConfigurationOutputSchema: Schema<PutGroupingConfigurationOutput> =
  s.object<PutGroupingConfigurationOutput>(
    {
      groupingConfiguration: groupingConfigurationSchema,
      _keysMap: {
        groupingConfiguration: "GroupingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
