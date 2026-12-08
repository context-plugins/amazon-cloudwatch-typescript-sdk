import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmTagsPropagationSchema, type AlarmTagsPropagation } from "./alarm-tags-propagation.js";

export type ActionConfiguration = {
  alarmTagsPropagation?: AlarmTagsPropagation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionConfigurationSchema: Schema<ActionConfiguration> = s.object<ActionConfiguration>(
  {
    alarmTagsPropagation: s.optional(s.lazy(() => alarmTagsPropagationSchema)),
    _keysMap: {
      alarmTagsPropagation: "AlarmTagsPropagation",
    },
  },
  { additionalProperties: s.json() },
);
