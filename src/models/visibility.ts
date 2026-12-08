import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether or not you can view the problem. Updates to ignored problems do not generate
 * notifications.
 */
export const Visibility = {
  Ignored: "IGNORED",
  Visible: "VISIBLE",
} as const;
export type Visibility = (typeof Visibility)[keyof typeof Visibility] | (string & {});

export const visibilitySchema: EnumSchema<Visibility> = s.enumOf<Visibility>(Visibility);
