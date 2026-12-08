import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTransformer = {
  Logs20140328GetTransformer: "Logs_20140328.GetTransformer",
} as const;
export type XAmzTargetGetTransformer =
  | (typeof XAmzTargetGetTransformer)[keyof typeof XAmzTargetGetTransformer]
  | (string & {});

export const xAmzTargetGetTransformerSchema: EnumSchema<XAmzTargetGetTransformer> =
  s.enumOf<XAmzTargetGetTransformer>(XAmzTargetGetTransformer);
