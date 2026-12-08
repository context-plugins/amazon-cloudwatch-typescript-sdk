import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigurationTemplates = {
  Logs20140328DescribeConfigurationTemplates: "Logs_20140328.DescribeConfigurationTemplates",
} as const;
export type XAmzTargetDescribeConfigurationTemplates =
  | (typeof XAmzTargetDescribeConfigurationTemplates)[keyof typeof XAmzTargetDescribeConfigurationTemplates]
  | (string & {});

export const xAmzTargetDescribeConfigurationTemplatesSchema: EnumSchema<XAmzTargetDescribeConfigurationTemplates> =
  s.enumOf<XAmzTargetDescribeConfigurationTemplates>(XAmzTargetDescribeConfigurationTemplates);
