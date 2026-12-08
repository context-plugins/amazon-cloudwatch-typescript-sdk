import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LabelOptions = {
  /**
   * The time zone to use for metric data return in this operation. The format is + or - followed by
   * four digits. The first two digits indicate the number of hours ahead or behind of UTC, and the
   * final two digits are the number of minutes. For example, +0130 indicates a time zone that is 1
   * hour and 30 minutes ahead of UTC. The default is +0000.
   */
  timezone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const labelOptionsSchema: Schema<LabelOptions> = s.object<LabelOptions>(
  {
    timezone: s.optional(s.string()),
    _keysMap: {
      timezone: "Timezone",
    },
  },
  { additionalProperties: s.json() },
);
