import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appMonitorConfigurationSchema, type AppMonitorConfiguration } from "./app-monitor-configuration.js";
import { customEventsSchema, type CustomEvents } from "./custom-events.js";
import {
  deobfuscationConfigurationSchema,
  type DeobfuscationConfiguration,
} from "./deobfuscation-configuration.js";

export type AppmonitorRequest = {
  /** A name for the app monitor. */
  name: string;
  /** The top-level internet domain name for which your application has administrative authority. */
  domain?: string;
  /**
   * List the domain names for which your application has administrative authority. The
   * CreateAppMonitor requires either the domain or the domain list.
   */
  domainList?: string[];
  /**
   * Assigns one or more tags (key-value pairs) to the app monitor. Tags can help you organize and
   * categorize your resources. You can also use them to scope user permissions by granting a user
   * permission to access or change only resources with certain tag values. Tags don't have any
   * semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.
   * You can associate as many as 50 tags with an app monitor. For more information, see Tagging
   * Amazon Web Services resources.
   */
  tags?: Record<string, string>;
  appMonitorConfiguration?: AppMonitorConfiguration;
  /**
   * Data collected by RUM is kept by RUM for 30 days and then deleted. This parameter specifies
   * whether RUM sends a copy of this telemetry data to Amazon CloudWatch Logs in your account. This
   * enables you to keep the telemetry data for more than 30 days, but it does incur Amazon
   * CloudWatch Logs charges. If you omit this parameter, the default is false.
   */
  cwLogEnabled?: boolean;
  customEvents?: CustomEvents;
  deobfuscationConfiguration?: DeobfuscationConfiguration;
  /**
   * The platform type for the app monitor. Valid values are Web for web applications, Android for
   * Android applications, and iOS for IOS applications. If you omit this parameter, the default is
   * Web.
   */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appmonitorRequestSchema: Schema<AppmonitorRequest> = s.object<AppmonitorRequest>(
  {
    name: s.string(),
    domain: s.optional(s.string()),
    domainList: s.optional(s.array(s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    appMonitorConfiguration: s.optional(s.lazy(() => appMonitorConfigurationSchema)),
    cwLogEnabled: s.optional(s.boolean()),
    customEvents: s.optional(s.lazy(() => customEventsSchema)),
    deobfuscationConfiguration: s.optional(s.lazy(() => deobfuscationConfigurationSchema)),
    platform: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      domain: "Domain",
      domainList: "DomainList",
      tags: "Tags",
      appMonitorConfiguration: "AppMonitorConfiguration",
      cwLogEnabled: "CwLogEnabled",
      customEvents: "CustomEvents",
      deobfuscationConfiguration: "DeobfuscationConfiguration",
      platform: "Platform",
    },
  },
  { additionalProperties: s.json() },
);
