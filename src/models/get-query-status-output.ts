import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetQueryStatusOutput = {
  /** The current status for a query. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryStatusOutputSchema: Schema<GetQueryStatusOutput> = s.object<GetQueryStatusOutput>(
  {
    status: s.string(),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
