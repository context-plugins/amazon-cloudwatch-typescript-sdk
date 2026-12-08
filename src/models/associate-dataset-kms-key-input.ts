import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateDatasetKmsKeyInput = {
  /**
   * Specifies the identifier of the dataset that you want to associate the KMS key with. For the
   * default dataset, you can specify either default or the full dataset Amazon Resource Name (ARN)
   * in the format arn:aws:cloudwatch:Region:account-id:dataset/default.
   */
  datasetIdentifier: string;
  /**
   * Specifies the Amazon Resource Name (ARN) of the customer managed KMS key to associate with the
   * dataset. The key must be a symmetric encryption KMS key (SYMMETRIC_DEFAULT) in the same Amazon
   * Web Services Region as the dataset. The ARN must be in the format
   * arn:aws:kms:Region:account-id:key/key-id . Key IDs, aliases, and alias ARNs are not accepted.
   * For more information about KMS key ARNs, see Key ARN in the Amazon Web Services Key Management
   * Service Developer Guide.
   */
  kmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateDatasetKmsKeyInputSchema: Schema<AssociateDatasetKmsKeyInput> =
  s.object<AssociateDatasetKmsKeyInput>(
    {
      datasetIdentifier: s.string(),
      kmsKeyArn: s.string(),
      _keysMap: {
        datasetIdentifier: "DatasetIdentifier",
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
