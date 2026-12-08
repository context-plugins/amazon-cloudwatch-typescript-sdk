import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDataset = {
  GraniteServiceVersion20100801GetDataset: "GraniteServiceVersion20100801.GetDataset",
} as const;
export type XAmzTargetGetDataset =
  | (typeof XAmzTargetGetDataset)[keyof typeof XAmzTargetGetDataset]
  | (string & {});

export const xAmzTargetGetDatasetSchema: EnumSchema<XAmzTargetGetDataset> =
  s.enumOf<XAmzTargetGetDataset>(XAmzTargetGetDataset);
