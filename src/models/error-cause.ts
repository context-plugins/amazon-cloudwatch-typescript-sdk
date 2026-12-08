import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error cause when the status is ERROR. */
export const ErrorCause = {
  FileNotFound: "FILE_NOT_FOUND",
  MethodNotFound: "METHOD_NOT_FOUND",
  LineNotExecutable: "LINE_NOT_EXECUTABLE",
  OverloadedMethods: "OVERLOADED_METHODS",
  LanguageMismatch: "LANGUAGE_MISMATCH",
  RuntimeError: "RUNTIME_ERROR",
} as const;
export type ErrorCause = (typeof ErrorCause)[keyof typeof ErrorCause] | (string & {});

export const errorCauseSchema: EnumSchema<ErrorCause> = s.enumOf<ErrorCause>(ErrorCause);
