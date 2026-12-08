import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Node = {
  /**
   * The key attributes that identify this node, including Type, Name, and Environment information.
   */
  keyAttributes: Record<string, string>;
  /** The name of the entity represented by this node. */
  name: string;
  /** A unique identifier for this node within the dependency graph. */
  nodeId: string;
  /** The operation associated with this node, if applicable. */
  operation?: string;
  /** The type of entity represented by this node, such as Service or Resource. */
  type?: string;
  /** The duration or processing time associated with this node, if applicable. */
  duration?: number;
  /** The status of the entity represented by this node. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeSchema: Schema<Node> = s.object<Node>(
  {
    keyAttributes: s.record(s.string(), s.string()),
    name: s.string(),
    nodeId: s.string(),
    operation: s.optional(s.string()),
    type: s.optional(s.string()),
    duration: s.optional(s.float64()),
    status: s.optional(s.string()),
    _keysMap: {
      keyAttributes: "KeyAttributes",
      name: "Name",
      nodeId: "NodeId",
      operation: "Operation",
      type: "Type",
      duration: "Duration",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
