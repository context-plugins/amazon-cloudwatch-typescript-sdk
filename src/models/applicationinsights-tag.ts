import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationinsightsTag = {
  /**
   * One part of a key-value pair that defines a tag. The maximum length of a tag key is 128
   * characters. The minimum length is 1 character.
   */
  key: string;
  /**
   * The optional part of a key-value pair that defines a tag. The maximum length of a tag value is
   * 256 characters. The minimum length is 0 characters. If you don't want an application to have a
   * specific tag value, don't specify a value for this parameter.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationinsightsTagSchema: Schema<ApplicationinsightsTag> = s.object<ApplicationinsightsTag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
