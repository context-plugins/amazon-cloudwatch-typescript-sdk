import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Monitor = {
  /** The name of the monitor. */
  monitorName: string;
  /** The Amazon Resource Name (ARN) of the monitor. */
  monitorArn: string;
  /** The status of a monitor. */
  status: string;
  /** The health of data processing for the monitor. */
  processingStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorSchema: Schema<Monitor> = s.object<Monitor>(
  {
    monitorName: s.string(),
    monitorArn: s.string(),
    status: s.string(),
    processingStatus: s.optional(s.string()),
    _keysMap: {
      monitorName: "MonitorName",
      monitorArn: "MonitorArn",
      status: "Status",
      processingStatus: "ProcessingStatus",
    },
  },
  { additionalProperties: s.json() },
);
