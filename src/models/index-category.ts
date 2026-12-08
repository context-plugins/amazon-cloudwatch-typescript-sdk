import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IndexCategory = {
  Default: "DEFAULT",
  Custom: "CUSTOM",
  Auto: "AUTO",
  Inactive: "INACTIVE",
} as const;
export type IndexCategory = (typeof IndexCategory)[keyof typeof IndexCategory] | (string & {});

export const indexCategorySchema: EnumSchema<IndexCategory> = s.enumOf<IndexCategory>(IndexCategory);
