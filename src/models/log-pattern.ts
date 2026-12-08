import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogPattern = {
  /**
   * The name of the log pattern. A log pattern name can contain as many as 30 characters, and it
   * cannot be empty. The characters can be Unicode letters, digits, or one of the following
   * symbols: period, dash, underscore.
   */
  patternSetName?: string;
  /**
   * The name of the log pattern. A log pattern name can contain as many as 50 characters, and it
   * cannot be empty. The characters can be Unicode letters, digits, or one of the following
   * symbols: period, dash, underscore.
   */
  patternName?: string;
  /**
   * A regular expression that defines the log pattern. A log pattern can contain as many as 50
   * characters, and it cannot be empty. The pattern must be DFA compatible. Patterns that utilize
   * forward lookahead or backreference constructions are not supported.
   */
  pattern?: string;
  /**
   * Rank of the log pattern. Must be a value between 1 and 1,000,000. The patterns are sorted by
   * rank, so we recommend that you set your highest priority patterns with the lowest rank. A
   * pattern of rank 1 will be the first to get matched to a log line. A pattern of rank 1,000,000
   * will be last to get matched. When you configure custom log patterns from the console, a Low
   * severity pattern translates to a 750,000 rank. A Medium severity pattern translates to a
   * 500,000 rank. And a High severity pattern translates to a 250,000 rank. Rank values less than 1
   * or greater than 1,000,000 are reserved for Ama
   */
  rank?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logPatternSchema: Schema<LogPattern> = s.object<LogPattern>(
  {
    patternSetName: s.optional(s.string()),
    patternName: s.optional(s.string()),
    pattern: s.optional(s.string()),
    rank: s.optional(s.int()),
    _keysMap: {
      patternSetName: "PatternSetName",
      patternName: "PatternName",
      pattern: "Pattern",
      rank: "Rank",
    },
  },
  { additionalProperties: s.json() },
);
