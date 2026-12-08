import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSourceSchema, type EventSource } from "./event-source.js";
import { ocsfVersionSchema, type OcsfVersion } from "./ocsf-version.js";

export type ParseToOcsf = {
  /**
   * The path to the field in the log event that you want to parse. If you omit this value, the
   * whole log message is parsed.
   */
  source?: string;
  /**
   * Specify the service or process that produces the log events that will be converted with this
   * processor.
   */
  eventSource: EventSource;
  /** Specify which version of the OCSF schema to use for the transformed log events. */
  ocsfVersion: OcsfVersion;
  /** The version of the OCSF mapping to use for parsing log data. */
  mappingVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parseToOcsfSchema: Schema<ParseToOcsf> = s.object<ParseToOcsf>(
  {
    source: s.optional(s.string()),
    eventSource: eventSourceSchema,
    ocsfVersion: ocsfVersionSchema,
    mappingVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
