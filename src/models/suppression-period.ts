import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suppressionUnitSchema, type SuppressionUnit } from "./suppression-unit.js";

export type SuppressionPeriod = {
  /**
   * Specifies the number of seconds, minutes or hours to suppress this anomaly. There is no
   * maximum.
   */
  value?: number;
  /** Specifies whether the value of value is in seconds, minutes, or hours. */
  suppressionUnit?: SuppressionUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suppressionPeriodSchema: Schema<SuppressionPeriod> = s.object<SuppressionPeriod>(
  {
    value: s.optional(s.int()),
    suppressionUnit: s.optional(s.lazy(() => suppressionUnitSchema)),
  },
  { additionalProperties: s.json() },
);
