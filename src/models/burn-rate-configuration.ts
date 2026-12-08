import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BurnRateConfiguration = {
  /** The number of minutes to use as the look-back window. */
  lookBackWindowMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const burnRateConfigurationSchema: Schema<BurnRateConfiguration> = s.object<BurnRateConfiguration>(
  {
    lookBackWindowMinutes: s.int(),
    _keysMap: {
      lookBackWindowMinutes: "LookBackWindowMinutes",
    },
  },
  { additionalProperties: s.json() },
);
