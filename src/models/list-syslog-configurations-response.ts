import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syslogConfigurationSchema, type SyslogConfiguration } from "./syslog-configuration.js";

export type ListSyslogConfigurationsResponse = {
  /** The list of syslog configurations. */
  syslogConfigurations?: SyslogConfiguration[];
  /** The token for the next set of items to return. The token expires after 24 hours. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSyslogConfigurationsResponseSchema: Schema<ListSyslogConfigurationsResponse> =
  s.object<ListSyslogConfigurationsResponse>(
    {
      syslogConfigurations: s.optional(s.array(s.lazy(() => syslogConfigurationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
