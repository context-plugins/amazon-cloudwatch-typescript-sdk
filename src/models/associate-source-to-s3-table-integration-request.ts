import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";

export type AssociateSourceToS3TableIntegrationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the S3 Table Integration to associate the data source with.
   */
  integrationArn: string;
  dataSource: DataSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSourceToS3TableIntegrationRequestSchema: Schema<AssociateSourceToS3TableIntegrationRequest> =
  s.object<AssociateSourceToS3TableIntegrationRequest>(
    {
      integrationArn: s.string(),
      dataSource: dataSourceSchema,
    },
    { additionalProperties: s.json() },
  );
