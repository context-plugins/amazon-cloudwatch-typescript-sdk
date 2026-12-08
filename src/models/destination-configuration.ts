import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lookupTableConfigurationSchema,
  type LookupTableConfiguration,
} from "./lookup-table-configuration.js";
import { s3ConfigurationSchema, type S3Configuration } from "./s3-configuration.js";

export type DestinationConfiguration = {
  s3Configuration?: S3Configuration;
  lookupTableConfiguration?: LookupTableConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConfigurationSchema: Schema<DestinationConfiguration> =
  s.object<DestinationConfiguration>(
    {
      s3Configuration: s.optional(s.lazy(() => s3ConfigurationSchema)),
      lookupTableConfiguration: s.optional(s.lazy(() => lookupTableConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
