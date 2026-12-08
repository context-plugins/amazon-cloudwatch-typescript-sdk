import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of error that caused the rejection of the entity when calling PutLogEvents. */
export const ErrorType = {
  InvalidEntity: "InvalidEntity",
  InvalidTypeValue: "InvalidTypeValue",
  InvalidKeyAttributes: "InvalidKeyAttributes",
  InvalidAttributes: "InvalidAttributes",
  EntitySizeTooLarge: "EntitySizeTooLarge",
  UnsupportedLogGroupType: "UnsupportedLogGroupType",
  MissingRequiredFields: "MissingRequiredFields",
} as const;
export type ErrorType = (typeof ErrorType)[keyof typeof ErrorType] | (string & {});

export const errorTypeSchema: EnumSchema<ErrorType> = s.enumOf<ErrorType>(ErrorType);
