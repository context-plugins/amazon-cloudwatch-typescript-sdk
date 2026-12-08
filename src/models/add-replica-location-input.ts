import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigInputSchema, type VpcConfigInput } from "./vpc-config-input.js";

export type AddReplicaLocationInput = {
  /**
   * The Amazon Web Services Region where the canary replica should be created, for example
   * us-east-1.
   */
  location: string;
  vpcConfig?: VpcConfigInput;
  /**
   * The Amazon Resource Name (ARN) of the customer-managed AWS Key Management Service (AWS KMS) key
   * used to encrypt the canary replica's AWS Lambda function environment variables at rest. If you
   * don't specify a value, the service uses an AWS-managed key.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addReplicaLocationInputSchema: Schema<AddReplicaLocationInput> =
  s.object<AddReplicaLocationInput>(
    {
      location: s.string(),
      vpcConfig: s.optional(s.lazy(() => vpcConfigInputSchema)),
      kmsKeyArn: s.optional(s.string()),
      _keysMap: {
        location: "Location",
        vpcConfig: "VpcConfig",
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
