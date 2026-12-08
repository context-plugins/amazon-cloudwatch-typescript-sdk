import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateMonitorOutput = {
  /** The Amazon Resource Name (ARN) of the monitor. */
  monitorArn: string;
  /** The status of a monitor. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMonitorOutputSchema: Schema<UpdateMonitorOutput> = s.object<UpdateMonitorOutput>(
  {
    monitorArn: s.string(),
    status: s.string(),
    _keysMap: {
      monitorArn: "MonitorArn",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
