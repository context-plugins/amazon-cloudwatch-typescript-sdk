import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestTransformer = {
  Logs20140328TestTransformer: "Logs_20140328.TestTransformer",
} as const;
export type XAmzTargetTestTransformer =
  | (typeof XAmzTargetTestTransformer)[keyof typeof XAmzTargetTestTransformer]
  | (string & {});

export const xAmzTargetTestTransformerSchema: EnumSchema<XAmzTargetTestTransformer> =
  s.enumOf<XAmzTargetTestTransformer>(XAmzTargetTestTransformer);
