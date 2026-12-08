import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The level of details of the audit findings. Supported values: BRIEF, DETAILED. */
export const DetailLevel = {
  Brief: "BRIEF",
  Detailed: "DETAILED",
} as const;
export type DetailLevel = (typeof DetailLevel)[keyof typeof DetailLevel] | (string & {});

export const detailLevelSchema: EnumSchema<DetailLevel> = s.enumOf<DetailLevel>(DetailLevel);
