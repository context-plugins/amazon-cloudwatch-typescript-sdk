import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exclusionWindowSchema, type ExclusionWindow } from "./exclusion-window.js";

export type ExclusionWindowsRequest = {
  /** The list of SLO IDs to add or remove exclusion windows from. */
  sloIds: string[];
  /**
   * A list of exclusion windows to add to the specified SLOs. You can add up to 10 exclusion
   * windows per SLO.
   */
  addExclusionWindows?: ExclusionWindow[];
  /**
   * A list of exclusion windows to remove from the specified SLOs. The window configuration must
   * match an existing exclusion window.
   */
  removeExclusionWindows?: ExclusionWindow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionWindowsRequestSchema: Schema<ExclusionWindowsRequest> =
  s.object<ExclusionWindowsRequest>(
    {
      sloIds: s.array(s.string()),
      addExclusionWindows: s.optional(s.array(s.lazy(() => exclusionWindowSchema))),
      removeExclusionWindows: s.optional(s.array(s.lazy(() => exclusionWindowSchema))),
      _keysMap: {
        sloIds: "SloIds",
        addExclusionWindows: "AddExclusionWindows",
        removeExclusionWindows: "RemoveExclusionWindows",
      },
    },
    { additionalProperties: s.json() },
  );
