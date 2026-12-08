import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceEntity = {
  /** The type of the service entity. */
  type?: string;
  /** The name of the service. */
  name?: string;
  /** The environment where the service is deployed. */
  environment?: string;
  /**
   * The Amazon Web Services account ID where the service is located. Provide this value only for
   * cross-account access.
   */
  awsAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceEntitySchema: Schema<ServiceEntity> = s.object<ServiceEntity>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    environment: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      name: "Name",
      environment: "Environment",
      awsAccountId: "AwsAccountId",
    },
  },
  { additionalProperties: s.json() },
);
