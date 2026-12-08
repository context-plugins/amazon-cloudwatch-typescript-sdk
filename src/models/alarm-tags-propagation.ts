import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlarmTagsPropagation = {
  /**
   * Set to true to include the alarm's tags. Set to false to stop including them. When this is
   * true, you must have the cloudwatch:ListTagsForResource permission on the alarm to create or
   * update it.
   */
  enabled: boolean;
  /**
   * The tag keys to include. Only the alarm's tags with these keys are included. You can specify 1
   * to 50 tag keys. Each tag key must be 1 to 128 characters long. You can't specify both
   * IncludedTagKeys and ExcludedTagKeys.
   */
  includedTagKeys?: string[];
  /**
   * The tag keys to exclude. All of the alarm's tags except those with these keys are included. You
   * can specify 1 to 50 tag keys. Each tag key must be 1 to 128 characters long. You can't specify
   * both IncludedTagKeys and ExcludedTagKeys.
   */
  excludedTagKeys?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmTagsPropagationSchema: Schema<AlarmTagsPropagation> = s.object<AlarmTagsPropagation>(
  {
    enabled: s.boolean(),
    includedTagKeys: s.optional(s.array(s.string())),
    excludedTagKeys: s.optional(s.array(s.string())),
    _keysMap: {
      enabled: "Enabled",
      includedTagKeys: "IncludedTagKeys",
      excludedTagKeys: "ExcludedTagKeys",
    },
  },
  { additionalProperties: s.json() },
);
