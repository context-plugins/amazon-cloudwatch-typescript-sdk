import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSinkRequest = {
  /** The ARN of the sink to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSinkRequestSchema: Schema<DeleteSinkRequest> = s.object<DeleteSinkRequest>(
  {
    identifier: s.string(),
    _keysMap: {
      identifier: "Identifier",
    },
  },
  { additionalProperties: s.json() },
);
