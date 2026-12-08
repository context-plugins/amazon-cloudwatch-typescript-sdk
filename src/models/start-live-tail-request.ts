import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartLiveTailRequest = {
  /**
   * An array where each item in the array is a log group to include in the Live Tail session.
   * Specify each log group by its ARN. If you specify an ARN, the ARN can't end with an asterisk
   * (*). You can include up to 10 log groups.
   */
  logGroupIdentifiers: string[];
  /**
   * If you specify this parameter, then only log events in the log streams that you specify here
   * are included in the Live Tail session. If you specify this field, you can't also specify the
   * logStreamNamePrefixes field. You can specify this parameter only if you specify only one log
   * group in logGroupIdentifiers.
   */
  logStreamNames?: string[];
  /**
   * If you specify this parameter, then only log events in the log streams that have names that
   * start with the prefixes that you specify here are included in the Live Tail session. If you
   * specify this field, you can't also specify the logStreamNames field. You can specify this
   * parameter only if you specify only one log group in logGroupIdentifiers.
   */
  logStreamNamePrefixes?: string[];
  /**
   * An optional pattern to use to filter the results to include only log events that match the
   * pattern. For example, a filter pattern of error 404 causes only log events that include both
   * error and 404 to be included in the Live Tail stream. Regular expression filter patterns are
   * supported. For more information about filter pattern syntax, see Filter and Pattern Syntax.
   */
  logEventFilterPattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startLiveTailRequestSchema: Schema<StartLiveTailRequest> = s.object<StartLiveTailRequest>(
  {
    logGroupIdentifiers: s.array(s.string()),
    logStreamNames: s.optional(s.array(s.string())),
    logStreamNamePrefixes: s.optional(s.array(s.string())),
    logEventFilterPattern: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
