import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetricStreamsInput = {
  /**
   * The array of the names of metric streams to start streaming. This is an "all or nothing"
   * operation. If you do not have permission to access all of the metric streams that you list
   * here, then none of the streams that you list in the operation will start streaming.
   */
  names: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetricStreamsInputSchema: Schema<StartMetricStreamsInput> =
  s.object<StartMetricStreamsInput>(
    {
      names: s.array(s.string()),
      _keysMap: {
        names: "Names",
      },
    },
    { additionalProperties: s.json() },
  );
