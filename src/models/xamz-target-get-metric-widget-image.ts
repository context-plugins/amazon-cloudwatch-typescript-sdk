import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMetricWidgetImage = {
  GraniteServiceVersion20100801GetMetricWidgetImage: "GraniteServiceVersion20100801.GetMetricWidgetImage",
} as const;
export type XAmzTargetGetMetricWidgetImage =
  | (typeof XAmzTargetGetMetricWidgetImage)[keyof typeof XAmzTargetGetMetricWidgetImage]
  | (string & {});

export const xAmzTargetGetMetricWidgetImageSchema: EnumSchema<XAmzTargetGetMetricWidgetImage> =
  s.enumOf<XAmzTargetGetMetricWidgetImage>(XAmzTargetGetMetricWidgetImage);
