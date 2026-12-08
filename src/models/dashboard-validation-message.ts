import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashboardValidationMessage = {
  /** The data path related to the message. */
  dataPath?: string;
  /** A message describing the error or warning. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardValidationMessageSchema: Schema<DashboardValidationMessage> =
  s.object<DashboardValidationMessage>(
    {
      dataPath: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        dataPath: "DataPath",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
