import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The programming language for this instrumentation point, such as Java, Python, or JavaScript. */
export const Language = {
  Java: "Java",
  Python: "Python",
  Javascript: "Javascript",
} as const;
export type Language = (typeof Language)[keyof typeof Language] | (string & {});

export const languageSchema: EnumSchema<Language> = s.enumOf<Language>(Language);
