import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogGroupConfiguration = {
  /**
   * Use this field to specify which log groups are to share their log events with the monitoring
   * account. Use the term LogGroupName and one or more of the following operands. Use single
   * quotation marks (') around log group names. The matching of log group names is case sensitive.
   * Each filter has a limit of five conditional operands. Conditional operands are AND and OR. =
   * and != AND OR LIKE and NOT LIKE. These can be used only as prefix searches. Include a % at the
   * end of the string that you want to search for and include. IN and NOT IN, using parentheses ( )
   * Examples: LogGroupName IN ('This-Log-Gr
   */
  filter: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logGroupConfigurationSchema: Schema<LogGroupConfiguration> = s.object<LogGroupConfiguration>(
  {
    filter: s.string(),
    _keysMap: {
      filter: "Filter",
    },
  },
  { additionalProperties: s.json() },
);
