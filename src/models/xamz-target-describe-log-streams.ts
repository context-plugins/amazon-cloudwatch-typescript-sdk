import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLogStreams = {
  Logs20140328DescribeLogStreams: "Logs_20140328.DescribeLogStreams",
} as const;
export type XAmzTargetDescribeLogStreams =
  | (typeof XAmzTargetDescribeLogStreams)[keyof typeof XAmzTargetDescribeLogStreams]
  | (string & {});

export const xAmzTargetDescribeLogStreamsSchema: EnumSchema<XAmzTargetDescribeLogStreams> =
  s.enumOf<XAmzTargetDescribeLogStreams>(XAmzTargetDescribeLogStreams);
