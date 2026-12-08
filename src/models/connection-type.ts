import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of connection between the nodes, indicating the nature of the relationship. */
export const ConnectionType = {
  Indirect: "INDIRECT",
  Direct: "DIRECT",
} as const;
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType] | (string & {});

export const connectionTypeSchema: EnumSchema<ConnectionType> = s.enumOf<ConnectionType>(ConnectionType);
