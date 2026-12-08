import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListConfigurationHistory = {
  Ec2WindowsBarleyServiceListConfigurationHistory: "EC2WindowsBarleyService.ListConfigurationHistory",
} as const;
export type XAmzTargetListConfigurationHistory =
  | (typeof XAmzTargetListConfigurationHistory)[keyof typeof XAmzTargetListConfigurationHistory]
  | (string & {});

export const xAmzTargetListConfigurationHistorySchema: EnumSchema<XAmzTargetListConfigurationHistory> =
  s.enumOf<XAmzTargetListConfigurationHistory>(XAmzTargetListConfigurationHistory);
