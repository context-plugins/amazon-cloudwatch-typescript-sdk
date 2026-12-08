import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupingIdentifier = {
  /**
   * The key that identifies the grouping characteristic. The format of the key uses dot notation.
   * Examples are, dataSource.Name, dataSource.Type, and dataSource.Format.
   */
  key?: string;
  /**
   * The value associated with the grouping characteristic. Examples are amazon_vpc, flow, and OCSF.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupingIdentifierSchema: Schema<GroupingIdentifier> = s.object<GroupingIdentifier>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
