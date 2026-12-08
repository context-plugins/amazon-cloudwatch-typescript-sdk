import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstrumentationConfigurationResponse = {
  /**
   * The result of the delete request. The value is DELETED when the configuration has been removed.
   *
   * @default "DELETED"
   */
  deletionStatus?: "DELETED";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstrumentationConfigurationResponseSchema: Schema<DeleteInstrumentationConfigurationResponse> =
  s.object<DeleteInstrumentationConfigurationResponse>(
    {
      deletionStatus: s.defaulted(s.literal("DELETED"), "DELETED"),
      _keysMap: {
        deletionStatus: "DeletionStatus",
      },
    },
    { additionalProperties: s.json() },
  );
