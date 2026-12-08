import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLogPatternRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the log pattern set. */
  patternSetName: string;
  /** The name of the log pattern. */
  patternName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLogPatternRequestSchema: Schema<DeleteLogPatternRequest> =
  s.object<DeleteLogPatternRequest>(
    {
      resourceGroupName: s.string(),
      patternSetName: s.string(),
      patternName: s.string(),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        patternSetName: "PatternSetName",
        patternName: "PatternName",
      },
    },
    { additionalProperties: s.json() },
  );
