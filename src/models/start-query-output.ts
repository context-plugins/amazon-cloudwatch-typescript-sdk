import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartQueryOutput = {
  /** The internally-generated identifier of a specific query. */
  queryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startQueryOutputSchema: Schema<StartQueryOutput> = s.object<StartQueryOutput>(
  {
    queryId: s.string(),
    _keysMap: {
      queryId: "QueryId",
    },
  },
  { additionalProperties: s.json() },
);
