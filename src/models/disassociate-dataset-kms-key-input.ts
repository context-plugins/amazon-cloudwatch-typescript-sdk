import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateDatasetKmsKeyInput = {
  /**
   * Specifies the identifier of the dataset from which to remove the KMS key association. For the
   * default dataset, you can specify either default or the full dataset Amazon Resource Name (ARN)
   * in the format arn:aws:cloudwatch:Region:account-id:dataset/default.
   */
  datasetIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateDatasetKmsKeyInputSchema: Schema<DisassociateDatasetKmsKeyInput> =
  s.object<DisassociateDatasetKmsKeyInput>(
    {
      datasetIdentifier: s.string(),
      _keysMap: {
        datasetIdentifier: "DatasetIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
