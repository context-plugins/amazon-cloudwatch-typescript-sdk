import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canaryRunSchema, type CanaryRun } from "./canary-run.js";

export type CanaryLastRun = {
  /** The name of the canary. */
  canaryName?: string;
  lastRun?: CanaryRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryLastRunSchema: Schema<CanaryLastRun> = s.object<CanaryLastRun>(
  {
    canaryName: s.optional(s.string()),
    lastRun: s.optional(s.lazy(() => canaryRunSchema)),
    _keysMap: {
      canaryName: "CanaryName",
      lastRun: "LastRun",
    },
  },
  { additionalProperties: s.json() },
);
