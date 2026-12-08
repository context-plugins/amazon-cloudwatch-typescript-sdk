import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the scheduled query. */
export const StateVariantCuirjm = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateVariantCuirjm = (typeof StateVariantCuirjm)[keyof typeof StateVariantCuirjm] | (string & {});

export const stateVariantCuirjmSchema: EnumSchema<StateVariantCuirjm> =
  s.enumOf<StateVariantCuirjm>(StateVariantCuirjm);
