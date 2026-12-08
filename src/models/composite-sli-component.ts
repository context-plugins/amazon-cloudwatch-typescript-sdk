import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CompositeSliComponent = {
  /** The name of the operation to include in the composite SLI. */
  operationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositeSliComponentSchema: Schema<CompositeSliComponent> = s.object<CompositeSliComponent>(
  {
    operationName: s.optional(s.string()),
    _keysMap: {
      operationName: "OperationName",
    },
  },
  { additionalProperties: s.json() },
);
