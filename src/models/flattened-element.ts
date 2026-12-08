import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you set flatten to true, use flattenedElement to specify which element, first or last, to
 * keep. You must specify this parameter if flatten is true
 */
export const FlattenedElement = {
  First: "first",
  Last: "last",
} as const;
export type FlattenedElement = (typeof FlattenedElement)[keyof typeof FlattenedElement] | (string & {});

export const flattenedElementSchema: EnumSchema<FlattenedElement> =
  s.enumOf<FlattenedElement>(FlattenedElement);
