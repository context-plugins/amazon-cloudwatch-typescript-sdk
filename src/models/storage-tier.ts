import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current storage tier for the account. */
export const StorageTier = {
  Standard: "STANDARD",
  IntelligentTiering: "INTELLIGENT_TIERING",
} as const;
export type StorageTier = (typeof StorageTier)[keyof typeof StorageTier] | (string & {});

export const storageTierSchema: EnumSchema<StorageTier> = s.enumOf<StorageTier>(StorageTier);
