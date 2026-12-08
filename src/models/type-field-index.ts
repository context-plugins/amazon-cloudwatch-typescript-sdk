import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of index. Specify FACET for facet-based indexing or FIELD_INDEX for field-based
 * indexing. This determines how the field is indexed and can be queried.
 */
export const TypeFieldIndex = {
  Facet: "FACET",
  FieldIndex: "FIELD_INDEX",
} as const;
export type TypeFieldIndex = (typeof TypeFieldIndex)[keyof typeof TypeFieldIndex] | (string & {});

export const typeFieldIndexSchema: EnumSchema<TypeFieldIndex> = s.enumOf<TypeFieldIndex>(TypeFieldIndex);
