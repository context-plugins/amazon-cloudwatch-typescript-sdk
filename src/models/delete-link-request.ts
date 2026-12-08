import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLinkRequest = {
  /** The ARN of the link to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLinkRequestSchema: Schema<DeleteLinkRequest> = s.object<DeleteLinkRequest>(
  {
    identifier: s.string(),
    _keysMap: {
      identifier: "Identifier",
    },
  },
  { additionalProperties: s.json() },
);
