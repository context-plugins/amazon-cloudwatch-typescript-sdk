import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";

export type Edge = {
  /** The identifier of the source node in this edge connection. */
  sourceNodeId?: string;
  /** The identifier of the destination node in this edge connection. */
  destinationNodeId?: string;
  /** The duration or latency associated with this connection, if applicable. */
  duration?: number;
  /** The type of connection between the nodes, indicating the nature of the relationship. */
  connectionType?: ConnectionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeSchema: Schema<Edge> = s.object<Edge>(
  {
    sourceNodeId: s.optional(s.string()),
    destinationNodeId: s.optional(s.string()),
    duration: s.optional(s.float64()),
    connectionType: s.optional(s.lazy(() => connectionTypeSchema)),
    _keysMap: {
      sourceNodeId: "SourceNodeId",
      destinationNodeId: "DestinationNodeId",
      duration: "Duration",
      connectionType: "ConnectionType",
    },
  },
  { additionalProperties: s.json() },
);
