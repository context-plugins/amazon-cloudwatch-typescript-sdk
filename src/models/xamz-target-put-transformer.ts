import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutTransformer = {
  Logs20140328PutTransformer: "Logs_20140328.PutTransformer",
} as const;
export type XAmzTargetPutTransformer =
  | (typeof XAmzTargetPutTransformer)[keyof typeof XAmzTargetPutTransformer]
  | (string & {});

export const xAmzTargetPutTransformerSchema: EnumSchema<XAmzTargetPutTransformer> =
  s.enumOf<XAmzTargetPutTransformer>(XAmzTargetPutTransformer);
