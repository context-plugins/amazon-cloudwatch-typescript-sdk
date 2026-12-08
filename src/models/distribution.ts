import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Distribution = {
  Random: "Random",
  ByLogStream: "ByLogStream",
} as const;
export type Distribution = (typeof Distribution)[keyof typeof Distribution] | (string & {});

export const distributionSchema: EnumSchema<Distribution> = s.enumOf<Distribution>(Distribution);
