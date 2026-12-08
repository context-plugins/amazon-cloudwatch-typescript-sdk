import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cwLogSchema, type CwLog } from "./cw-log.js";

export type DataStorage = {
  cwLog?: CwLog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataStorageSchema: Schema<DataStorage> = s.object<DataStorage>(
  {
    cwLog: s.optional(s.lazy(() => cwLogSchema)),
    _keysMap: {
      cwLog: "CwLog",
    },
  },
  { additionalProperties: s.json() },
);
