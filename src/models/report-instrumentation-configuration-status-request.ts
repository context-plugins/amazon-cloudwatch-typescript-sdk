import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationConfigurationStatusReportSchema,
  type InstrumentationConfigurationStatusReport,
} from "./instrumentation-configuration-status-report.js";

export type ReportInstrumentationConfigurationStatusRequest = {
  /** The service that the reported configurations belong to. */
  service: string;
  /** The environment that the service is running in. */
  environment: string;
  /**
   * An array of configuration status reports (up to 100) that include the instrumentation type,
   * signal type, location hash, status, timestamp, and optional error cause.
   */
  configurations: InstrumentationConfigurationStatusReport[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportInstrumentationConfigurationStatusRequestSchema: Schema<ReportInstrumentationConfigurationStatusRequest> =
  s.object<ReportInstrumentationConfigurationStatusRequest>(
    {
      service: s.string(),
      environment: s.string(),
      configurations: s.array(s.lazy(() => instrumentationConfigurationStatusReportSchema)),
      _keysMap: {
        service: "Service",
        environment: "Environment",
        configurations: "Configurations",
      },
    },
    { additionalProperties: s.json() },
  );
