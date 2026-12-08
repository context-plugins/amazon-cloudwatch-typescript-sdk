import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoundTripTime = {
  /** RTT at the 50th percentile (p50). */
  p50?: number;
  /** RTT at the 90th percentile (p90). */
  p90?: number;
  /** RTT at the 95th percentile (p95). */
  p95?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roundTripTimeSchema: Schema<RoundTripTime> = s.object<RoundTripTime>(
  {
    p50: s.optional(s.float64()),
    p90: s.optional(s.float64()),
    p95: s.optional(s.float64()),
    _keysMap: {
      p50: "P50",
      p90: "P90",
      p95: "P95",
    },
  },
  { additionalProperties: s.json() },
);
