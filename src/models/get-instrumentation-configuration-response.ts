import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationConfigurationSchema,
  type InstrumentationConfiguration,
} from "./instrumentation-configuration.js";

export type GetInstrumentationConfigurationResponse = {
  configuration: InstrumentationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstrumentationConfigurationResponseSchema: Schema<GetInstrumentationConfigurationResponse> =
  s.object<GetInstrumentationConfigurationResponse>(
    {
      configuration: instrumentationConfigurationSchema,
      _keysMap: {
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
