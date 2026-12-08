import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error cause when the status is ERROR, such as the file or method not being found. */
export const ErrorCauseInstrumentationConfigurationStatusReport = {
  FileNotFound: "FILE_NOT_FOUND",
  MethodNotFound: "METHOD_NOT_FOUND",
  LineNotExecutable: "LINE_NOT_EXECUTABLE",
  OverloadedMethods: "OVERLOADED_METHODS",
  LanguageMismatch: "LANGUAGE_MISMATCH",
  RuntimeError: "RUNTIME_ERROR",
} as const;
export type ErrorCauseInstrumentationConfigurationStatusReport =
  | (typeof ErrorCauseInstrumentationConfigurationStatusReport)[keyof typeof ErrorCauseInstrumentationConfigurationStatusReport]
  | (string & {});

export const errorCauseInstrumentationConfigurationStatusReportSchema: EnumSchema<ErrorCauseInstrumentationConfigurationStatusReport> =
  s.enumOf<ErrorCauseInstrumentationConfigurationStatusReport>(
    ErrorCauseInstrumentationConfigurationStatusReport,
  );
