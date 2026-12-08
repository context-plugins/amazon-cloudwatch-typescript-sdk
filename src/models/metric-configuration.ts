import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricConfiguration = {
  /**
   * Use this field to specify which metrics are to be shared with the monitoring account. Use the
   * term Namespace and one or more of the following operands. Use single quotation marks (') around
   * namespace names. The matching of namespace names is case sensitive. Each filter has a limit of
   * five conditional operands. Conditional operands are AND and OR. = and != AND OR LIKE and NOT
   * LIKE. These can be used only as prefix searches. Include a % at the end of the string that you
   * want to search for and include. IN and NOT IN, using parentheses ( ) Examples: Namespace NOT
   * LIKE 'AWS/%' includes only namespa
   */
  filter: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricConfigurationSchema: Schema<MetricConfiguration> = s.object<MetricConfiguration>(
  {
    filter: s.string(),
    _keysMap: {
      filter: "Filter",
    },
  },
  { additionalProperties: s.json() },
);
