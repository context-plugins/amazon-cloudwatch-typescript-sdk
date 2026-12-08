import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutSyslogConfiguration = {
  Logs20140328PutSyslogConfiguration: "Logs_20140328.PutSyslogConfiguration",
} as const;
export type XAmzTargetPutSyslogConfiguration =
  | (typeof XAmzTargetPutSyslogConfiguration)[keyof typeof XAmzTargetPutSyslogConfiguration]
  | (string & {});

export const xAmzTargetPutSyslogConfigurationSchema: EnumSchema<XAmzTargetPutSyslogConfiguration> =
  s.enumOf<XAmzTargetPutSyslogConfiguration>(XAmzTargetPutSyslogConfiguration);
