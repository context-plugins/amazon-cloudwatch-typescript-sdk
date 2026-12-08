import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLevelObjectiveBudgetReportError = {
  /** The name of the SLO that this error is related to. */
  name: string;
  /** The ARN of the SLO that this error is related to. */
  arn: string;
  /** The error code for this error. */
  errorCode: string;
  /** The message for this error. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelObjectiveBudgetReportErrorSchema: Schema<ServiceLevelObjectiveBudgetReportError> =
  s.object<ServiceLevelObjectiveBudgetReportError>(
    {
      name: s.string(),
      arn: s.string(),
      errorCode: s.string(),
      errorMessage: s.string(),
      _keysMap: {
        name: "Name",
        arn: "Arn",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
