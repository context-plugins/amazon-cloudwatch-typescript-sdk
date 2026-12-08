import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutQueryDefinition = {
  Logs20140328PutQueryDefinition: "Logs_20140328.PutQueryDefinition",
} as const;
export type XAmzTargetPutQueryDefinition =
  | (typeof XAmzTargetPutQueryDefinition)[keyof typeof XAmzTargetPutQueryDefinition]
  | (string & {});

export const xAmzTargetPutQueryDefinitionSchema: EnumSchema<XAmzTargetPutQueryDefinition> =
  s.enumOf<XAmzTargetPutQueryDefinition>(XAmzTargetPutQueryDefinition);
