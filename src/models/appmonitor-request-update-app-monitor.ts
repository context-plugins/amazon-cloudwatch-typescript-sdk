import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appMonitorConfigurationSchema, type AppMonitorConfiguration } from "./app-monitor-configuration.js";
import { customEventsSchema, type CustomEvents } from "./custom-events.js";
import {
  deobfuscationConfigurationSchema,
  type DeobfuscationConfiguration,
} from "./deobfuscation-configuration.js";

export type AppmonitorRequestUpdateAppMonitor = {
  /** The top-level internet domain name for which your application has administrative authority. */
  domain?: string;
  /**
   * List the domain names for which your application has administrative authority. The
   * UpdateAppMonitor allows either the domain or the domain list.
   */
  domainList?: string[];
  appMonitorConfiguration?: AppMonitorConfiguration;
  /**
   * Data collected by RUM is kept by RUM for 30 days and then deleted. This parameter specifies
   * whether RUM sends a copy of this telemetry data to Amazon CloudWatch Logs in your account. This
   * enables you to keep the telemetry data for more than 30 days, but it does incur Amazon
   * CloudWatch Logs charges.
   */
  cwLogEnabled?: boolean;
  customEvents?: CustomEvents;
  deobfuscationConfiguration?: DeobfuscationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appmonitorRequestUpdateAppMonitorSchema: Schema<AppmonitorRequestUpdateAppMonitor> =
  s.object<AppmonitorRequestUpdateAppMonitor>(
    {
      domain: s.optional(s.string()),
      domainList: s.optional(s.array(s.string())),
      appMonitorConfiguration: s.optional(s.lazy(() => appMonitorConfigurationSchema)),
      cwLogEnabled: s.optional(s.boolean()),
      customEvents: s.optional(s.lazy(() => customEventsSchema)),
      deobfuscationConfiguration: s.optional(s.lazy(() => deobfuscationConfigurationSchema)),
      _keysMap: {
        domain: "Domain",
        domainList: "DomainList",
        appMonitorConfiguration: "AppMonitorConfiguration",
        cwLogEnabled: "CwLogEnabled",
        customEvents: "CustomEvents",
        deobfuscationConfiguration: "DeobfuscationConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
