import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CwLog = {
  /**
   * Indicated whether the app monitor stores copies of the data that RUM collects in CloudWatch
   * Logs.
   */
  cwLogEnabled?: boolean;
  /** The name of the log group where the copies are stored. */
  cwLogGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cwLogSchema: Schema<CwLog> = s.object<CwLog>(
  {
    cwLogEnabled: s.optional(s.boolean()),
    cwLogGroup: s.optional(s.string()),
    _keysMap: {
      cwLogEnabled: "CwLogEnabled",
      cwLogGroup: "CwLogGroup",
    },
  },
  { additionalProperties: s.json() },
);
