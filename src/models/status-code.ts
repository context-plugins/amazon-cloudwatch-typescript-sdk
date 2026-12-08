import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the returned data. Complete indicates that all data points in the requested time
 * range were returned. PartialData means that an incomplete set of data points were returned. You
 * can use the NextToken value that was returned and repeat your request to get more data points.
 * NextToken is not returned if you are performing a math expression. InternalError indicates that
 * an error occurred. Retry your request using NextToken, if present.
 */
export const StatusCode = {
  Complete: "Complete",
  InternalError: "InternalError",
  PartialData: "PartialData",
  Forbidden: "Forbidden",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
