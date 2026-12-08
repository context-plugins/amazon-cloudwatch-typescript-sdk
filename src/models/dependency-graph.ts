import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { edgeSchema, type Edge } from "./edge.js";
import { nodeSchema, type Node } from "./node.js";

export type DependencyGraph = {
  /**
   * An array of nodes representing the services, resources, or other entities in the dependency
   * graph.
   */
  nodes?: Node[];
  /**
   * An array of edges representing the connections and relationships between the nodes in the
   * dependency graph.
   */
  edges?: Edge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencyGraphSchema: Schema<DependencyGraph> = s.object<DependencyGraph>(
  {
    nodes: s.optional(s.array(s.lazy(() => nodeSchema))),
    edges: s.optional(s.array(s.lazy(() => edgeSchema))),
    _keysMap: {
      nodes: "Nodes",
      edges: "Edges",
    },
  },
  { additionalProperties: s.json() },
);
