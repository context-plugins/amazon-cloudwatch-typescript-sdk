import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupingAttributeDefinitionSchema,
  type GroupingAttributeDefinition,
} from "./grouping-attribute-definition.js";

export type GroupingConfigurationRequest = {
  /**
   * An array of grouping attribute definitions that specify how services should be grouped. Each
   * definition includes a friendly name, source keys to derive the grouping value from, and an
   * optional default value.
   */
  groupingAttributeDefinitions: GroupingAttributeDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupingConfigurationRequestSchema: Schema<GroupingConfigurationRequest> =
  s.object<GroupingConfigurationRequest>(
    {
      groupingAttributeDefinitions: s.array(s.lazy(() => groupingAttributeDefinitionSchema)),
      _keysMap: {
        groupingAttributeDefinitions: "GroupingAttributeDefinitions",
      },
    },
    { additionalProperties: s.json() },
  );
