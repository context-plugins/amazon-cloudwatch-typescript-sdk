import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exclusionWindowSchema, type ExclusionWindow } from "./exclusion-window.js";

export type ListServiceLevelObjectiveExclusionWindowsOutput = {
  /** A list of exclusion windows configured for the SLO. */
  exclusionWindows: ExclusionWindow[];
  /**
   * Include this value, if it was returned by the previous operation, to get the next set of
   * service level objectives.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceLevelObjectiveExclusionWindowsOutputSchema: Schema<ListServiceLevelObjectiveExclusionWindowsOutput> =
  s.object<ListServiceLevelObjectiveExclusionWindowsOutput>(
    {
      exclusionWindows: s.array(s.lazy(() => exclusionWindowSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        exclusionWindows: "ExclusionWindows",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
