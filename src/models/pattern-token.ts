import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PatternToken = {
  /**
   * For a dynamic token, this indicates where in the pattern that this token appears, related to
   * other dynamic tokens. The dynamic token that appears first has a value of 1, the one that
   * appears second is 2, and so on.
   */
  dynamicTokenPosition?: number;
  /** Specifies whether this is a dynamic token. */
  isDynamic?: boolean;
  /** The string represented by this token. If this is a dynamic token, the value will be */
  tokenString?: string;
  /**
   * Contains the values found for a dynamic token, and the number of times each value was found.
   */
  enumerations?: Record<string, number>;
  /**
   * A name that CloudWatch Logs assigned to this dynamic token to make the pattern more readable.
   * The string part of the inferredTokenName gives you a clearer idea of the content of this token.
   * The number part of the inferredTokenName shows where in the pattern this token appears,
   * compared to other dynamic tokens. CloudWatch Logs assigns the string part of the name based on
   * analyzing the content of the log events that contain it. For example, an inferred token name of
   * IPAddress-3 means that the token represents an IP address, and this token is the third dynamic
   * token in the pattern.
   */
  inferredTokenName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const patternTokenSchema: Schema<PatternToken> = s.object<PatternToken>(
  {
    dynamicTokenPosition: s.optional(s.int()),
    isDynamic: s.optional(s.boolean()),
    tokenString: s.optional(s.string()),
    enumerations: s.optional(s.record(s.string(), s.int())),
    inferredTokenName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
