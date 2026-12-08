import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupingAttributeDefinitionSchema,
  type GroupingAttributeDefinition,
} from "./grouping-attribute-definition.js";

export type GroupingConfiguration = {
  /**
   * An array of grouping attribute definitions that specify how services should be grouped based on
   * various attributes and source keys.
   */
  groupingAttributeDefinitions: GroupingAttributeDefinition[];
  /**
   * The timestamp when this grouping configuration was last updated. When used in a raw HTTP Query
   * API, it is formatted as epoch time in seconds.
   */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupingConfigurationSchema: Schema<GroupingConfiguration> = s.object<GroupingConfiguration>(
  {
    groupingAttributeDefinitions: s.array(s.lazy(() => groupingAttributeDefinitionSchema)),
    updatedAt: s.string(),
    _keysMap: {
      groupingAttributeDefinitions: "GroupingAttributeDefinitions",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
