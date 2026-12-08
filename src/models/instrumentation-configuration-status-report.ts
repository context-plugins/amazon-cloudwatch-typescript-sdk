import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCauseInstrumentationConfigurationStatusReportSchema,
  type ErrorCauseInstrumentationConfigurationStatusReport,
} from "./error-cause-instrumentation-configuration-status-report.js";
import {
  instrumentationTypeInstrumentationConfigurationStatusReportSchema,
  type InstrumentationTypeInstrumentationConfigurationStatusReport,
} from "./instrumentation-type-instrumentation-configuration-status-report.js";
import {
  statusInstrumentationConfigurationStatusReportSchema,
  type StatusInstrumentationConfigurationStatusReport,
} from "./status-instrumentation-configuration-status-report.js";

export type InstrumentationConfigurationStatusReport = {
  /** The type of instrumentation configuration being reported. */
  instrumentationType: InstrumentationTypeInstrumentationConfigurationStatusReport;
  /** The telemetry signal type for this instrumentation configuration. @default "SNAPSHOT" */
  signalType?: "SNAPSHOT";
  /**
   * The stable hash of the instrumentation location that identifies the configuration being
   * reported.
   */
  locationHash: string;
  /** The status of the instrumentation configuration: READY, ERROR, ACTIVE, or DISABLED. */
  status: StatusInstrumentationConfigurationStatusReport;
  /** The timestamp when the status event occurred. */
  time: string;
  /** The error cause when the status is ERROR, such as the file or method not being found. */
  errorCause?: ErrorCauseInstrumentationConfigurationStatusReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instrumentationConfigurationStatusReportSchema: Schema<InstrumentationConfigurationStatusReport> =
  s.object<InstrumentationConfigurationStatusReport>(
    {
      instrumentationType: instrumentationTypeInstrumentationConfigurationStatusReportSchema,
      signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
      locationHash: s.string(),
      status: statusInstrumentationConfigurationStatusReportSchema,
      time: s.string(),
      errorCause: s.optional(s.lazy(() => errorCauseInstrumentationConfigurationStatusReportSchema)),
      _keysMap: {
        instrumentationType: "InstrumentationType",
        signalType: "SignalType",
        locationHash: "LocationHash",
        status: "Status",
        time: "Time",
        errorCause: "ErrorCause",
      },
    },
    { additionalProperties: s.json() },
  );
