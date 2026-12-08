import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDatasetOutput = {
  /** Returns the identifier of the dataset. */
  datasetId: string;
  /**
   * Returns the Amazon Resource Name (ARN) of the dataset, in the format
   * arn:aws:cloudwatch:Region:account-id:dataset/dataset-id .
   */
  arn: string;
  /**
   * Returns the Amazon Resource Name (ARN) of the customer managed Amazon Web Services KMS key that
   * is currently associated with the dataset, if any. If the dataset is not associated with a
   * customer managed KMS key, this field is not included in the response and the dataset is
   * encrypted at rest using an Amazon Web Services owned key.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDatasetOutputSchema: Schema<GetDatasetOutput> = s.object<GetDatasetOutput>(
  {
    datasetId: s.string(),
    arn: s.string(),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      datasetId: "DatasetId",
      arn: "Arn",
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
