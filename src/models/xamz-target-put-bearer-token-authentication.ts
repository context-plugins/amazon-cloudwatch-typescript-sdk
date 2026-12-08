import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutBearerTokenAuthentication = {
  Logs20140328PutBearerTokenAuthentication: "Logs_20140328.PutBearerTokenAuthentication",
} as const;
export type XAmzTargetPutBearerTokenAuthentication =
  | (typeof XAmzTargetPutBearerTokenAuthentication)[keyof typeof XAmzTargetPutBearerTokenAuthentication]
  | (string & {});

export const xAmzTargetPutBearerTokenAuthenticationSchema: EnumSchema<XAmzTargetPutBearerTokenAuthentication> =
  s.enumOf<XAmzTargetPutBearerTokenAuthentication>(XAmzTargetPutBearerTokenAuthentication);
