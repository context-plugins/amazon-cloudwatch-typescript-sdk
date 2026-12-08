import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryEntity = {
  /** The name of the CloudWatch Synthetics canary. */
  canaryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryEntitySchema: Schema<CanaryEntity> = s.object<CanaryEntity>(
  {
    canaryName: s.string(),
    _keysMap: {
      canaryName: "CanaryName",
    },
  },
  { additionalProperties: s.json() },
);
