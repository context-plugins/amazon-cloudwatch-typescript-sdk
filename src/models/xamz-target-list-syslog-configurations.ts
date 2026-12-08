import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSyslogConfigurations = {
  Logs20140328ListSyslogConfigurations: "Logs_20140328.ListSyslogConfigurations",
} as const;
export type XAmzTargetListSyslogConfigurations =
  | (typeof XAmzTargetListSyslogConfigurations)[keyof typeof XAmzTargetListSyslogConfigurations]
  | (string & {});

export const xAmzTargetListSyslogConfigurationsSchema: EnumSchema<XAmzTargetListSyslogConfigurations> =
  s.enumOf<XAmzTargetListSyslogConfigurations>(XAmzTargetListSyslogConfigurations);
