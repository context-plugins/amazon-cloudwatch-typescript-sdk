import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Config = {
  /** The Amazon S3 bucket name. */
  bucketName?: string;
  /** The Amazon S3 bucket prefix. */
  bucketPrefix?: string;
  /** The status of publishing Internet Monitor internet measurements to an Amazon S3 bucket. */
  logDeliveryStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigSchema: Schema<S3Config> = s.object<S3Config>(
  {
    bucketName: s.optional(s.string()),
    bucketPrefix: s.optional(s.string()),
    logDeliveryStatus: s.optional(s.string()),
    _keysMap: {
      bucketName: "BucketName",
      bucketPrefix: "BucketPrefix",
      logDeliveryStatus: "LogDeliveryStatus",
    },
  },
  { additionalProperties: s.json() },
);
