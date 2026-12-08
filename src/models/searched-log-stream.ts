import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchedLogStream = {
  /** The name of the log stream. */
  logStreamName?: string;
  /** Indicates whether all the events in this log stream were searched. */
  searchedCompletely?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchedLogStreamSchema: Schema<SearchedLogStream> = s.object<SearchedLogStream>(
  {
    logStreamName: s.optional(s.string()),
    searchedCompletely: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
