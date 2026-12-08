import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InheritedProperty = {
  AccountDataProtection: "ACCOUNT_DATA_PROTECTION",
} as const;
export type InheritedProperty = (typeof InheritedProperty)[keyof typeof InheritedProperty] | (string & {});

export const inheritedPropertySchema: EnumSchema<InheritedProperty> =
  s.enumOf<InheritedProperty>(InheritedProperty);
