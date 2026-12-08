import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wallClockWindowSchema, type WallClockWindow } from "./wall-clock-window.js";

/** Exactly one member is set. */
export type EvaluationWindow = {
  wallClockWindow?: WallClockWindow;
  slidingWindow?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationWindowSchema: Schema<EvaluationWindow> = s.object<EvaluationWindow>(
  {
    wallClockWindow: s.optional(s.lazy(() => wallClockWindowSchema)),
    slidingWindow: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      wallClockWindow: "WallClockWindow",
      slidingWindow: "SlidingWindow",
    },
  },
  { additionalProperties: s.json() },
);
