import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appMonitorSchema, type AppMonitor } from "./app-monitor.js";

export type GetAppMonitorResponse = {
  appMonitor?: AppMonitor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAppMonitorResponseSchema: Schema<GetAppMonitorResponse> = s.object<GetAppMonitorResponse>(
  {
    appMonitor: s.optional(s.lazy(() => appMonitorSchema)),
    _keysMap: {
      appMonitor: "AppMonitor",
    },
  },
  { additionalProperties: s.json() },
);
