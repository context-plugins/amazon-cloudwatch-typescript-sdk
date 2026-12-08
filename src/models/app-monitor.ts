import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appMonitorConfigurationSchema, type AppMonitorConfiguration } from "./app-monitor-configuration.js";
import { customEventsSchema, type CustomEvents } from "./custom-events.js";
import { dataStorageSchema, type DataStorage } from "./data-storage.js";
import {
  deobfuscationConfigurationSchema,
  type DeobfuscationConfiguration,
} from "./deobfuscation-configuration.js";

export type AppMonitor = {
  /** The name of the app monitor. */
  name?: string;
  /** The top-level internet domain name for which your application has administrative authority. */
  domain?: string;
  /** List the domain names for which your application has administrative authority. */
  domainList?: string[];
  /** The unique ID of this app monitor. */
  id?: string;
  /** The date and time that this app monitor was created. */
  created?: string;
  /** The date and time of the most recent changes to this app monitor's configuration. */
  lastModified?: string;
  /** The list of tag keys and values associated with this app monitor. */
  tags?: Record<string, string>;
  /** The current state of the app monitor. */
  state?: string;
  appMonitorConfiguration?: AppMonitorConfiguration;
  dataStorage?: DataStorage;
  customEvents?: CustomEvents;
  deobfuscationConfiguration?: DeobfuscationConfiguration;
  /**
   * The platform type for this app monitor. Valid values are Web for web applications , Android for
   * Android applications, and iOS for IOS applications.
   */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appMonitorSchema: Schema<AppMonitor> = s.object<AppMonitor>(
  {
    name: s.optional(s.string()),
    domain: s.optional(s.string()),
    domainList: s.optional(s.array(s.string())),
    id: s.optional(s.string()),
    created: s.optional(s.string()),
    lastModified: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    state: s.optional(s.string()),
    appMonitorConfiguration: s.optional(s.lazy(() => appMonitorConfigurationSchema)),
    dataStorage: s.optional(s.lazy(() => dataStorageSchema)),
    customEvents: s.optional(s.lazy(() => customEventsSchema)),
    deobfuscationConfiguration: s.optional(s.lazy(() => deobfuscationConfigurationSchema)),
    platform: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      domain: "Domain",
      domainList: "DomainList",
      id: "Id",
      created: "Created",
      lastModified: "LastModified",
      tags: "Tags",
      state: "State",
      appMonitorConfiguration: "AppMonitorConfiguration",
      dataStorage: "DataStorage",
      customEvents: "CustomEvents",
      deobfuscationConfiguration: "DeobfuscationConfiguration",
      platform: "Platform",
    },
  },
  { additionalProperties: s.json() },
);
