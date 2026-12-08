import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";

export type CodeLocation = {
  /**
   * The programming language for this instrumentation point, such as Java, Python, or JavaScript.
   */
  language: Language;
  /**
   * The package, module, or namespace that contains the target code, for example com.amazon.payment
   * or payment_service.
   */
  codeUnit?: string;
  /**
   * The class or type name that contains the method. This is required for Java and optional for
   * Python module-level functions.
   */
  className?: string;
  /** The method or function name to instrument, such as validateCreditCard or __init__. */
  methodName?: string;
  /**
   * The source file path relative to the project or source root, such as
   * src/payment/PaymentProcessor.java or src/payment/PaymentProcessor.py.
   */
  filePath: string;
  /**
   * The line number to instrument. Provide this to disambiguate overloaded methods and to target a
   * specific line when needed.
   */
  lineNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeLocationSchema: Schema<CodeLocation> = s.object<CodeLocation>(
  {
    language: languageSchema,
    codeUnit: s.optional(s.string()),
    className: s.optional(s.string()),
    methodName: s.optional(s.string()),
    filePath: s.string(),
    lineNumber: s.optional(s.int()),
    _keysMap: {
      language: "Language",
      codeUnit: "CodeUnit",
      className: "ClassName",
      methodName: "MethodName",
      filePath: "FilePath",
      lineNumber: "LineNumber",
    },
  },
  { additionalProperties: s.json() },
);
