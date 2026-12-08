import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationUnitWindowSchema, type DurationUnitWindow } from "./duration-unit-window.js";

export type Window = {
  /** The unit of time for the exclusion window duration. Valid values: MINUTE, HOUR, DAY, MONTH. */
  durationUnit: DurationUnitWindow;
  /** The number of time units for the exclusion window length. */
  duration: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const windowSchema: Schema<Window> = s.object<Window>(
  {
    durationUnit: durationUnitWindowSchema,
    duration: s.int(),
    _keysMap: {
      durationUnit: "DurationUnit",
      duration: "Duration",
    },
  },
  { additionalProperties: s.json() },
);
