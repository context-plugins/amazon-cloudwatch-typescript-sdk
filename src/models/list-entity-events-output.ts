import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeEventSchema, type ChangeEvent } from "./change-event.js";

export type ListEntityEventsOutput = {
  /**
   * The start of the time period that the returned change events apply to. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example: 1698778057
   */
  startTime: string;
  /**
   * The end of the time period that the returned change events apply to. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example: 1698778057
   */
  endTime: string;
  /**
   * An array of structures, where each structure contains information about one change event that
   * occurred for the specified entity during the requested time period.
   */
  changeEvents: ChangeEvent[];
  /** Include this value in your next use of this API to get the next set of change events. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntityEventsOutputSchema: Schema<ListEntityEventsOutput> = s.object<ListEntityEventsOutput>(
  {
    startTime: s.string(),
    endTime: s.string(),
    changeEvents: s.array(s.lazy(() => changeEventSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
      changeEvents: "ChangeEvents",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
