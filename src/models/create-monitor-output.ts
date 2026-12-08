import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMonitorOutput = {
  /** The Amazon Resource Name (ARN) of the monitor. */
  arn: string;
  /** The status of a monitor. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMonitorOutputSchema: Schema<CreateMonitorOutput> = s.object<CreateMonitorOutput>(
  {
    arn: s.string(),
    status: s.string(),
    _keysMap: {
      arn: "Arn",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
