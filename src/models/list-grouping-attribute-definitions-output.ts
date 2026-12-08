import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupingAttributeDefinitionSchema,
  type GroupingAttributeDefinition,
} from "./grouping-attribute-definition.js";

export type ListGroupingAttributeDefinitionsOutput = {
  /**
   * An array of structures, where each structure contains information about one grouping attribute
   * definition, including the grouping name, source keys, and default values.
   */
  groupingAttributeDefinitions: GroupingAttributeDefinition[];
  /**
   * The timestamp when the grouping configuration was last updated. When used in a raw HTTP Query
   * API, it is formatted as epoch time in seconds.
   */
  updatedAt?: string;
  /**
   * Include this value in your next use of this API to get the next set of grouping attribute
   * definitions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupingAttributeDefinitionsOutputSchema: Schema<ListGroupingAttributeDefinitionsOutput> =
  s.object<ListGroupingAttributeDefinitionsOutput>(
    {
      groupingAttributeDefinitions: s.array(s.lazy(() => groupingAttributeDefinitionSchema)),
      updatedAt: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        groupingAttributeDefinitions: "GroupingAttributeDefinitions",
        updatedAt: "UpdatedAt",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
