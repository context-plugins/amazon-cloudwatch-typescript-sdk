import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of change event that occurred, such as DEPLOYMENT. */
export const ChangeEventType = {
  Deployment: "DEPLOYMENT",
  Configuration: "CONFIGURATION",
} as const;
export type ChangeEventType = (typeof ChangeEventType)[keyof typeof ChangeEventType] | (string & {});

export const changeEventTypeSchema: EnumSchema<ChangeEventType> = s.enumOf<ChangeEventType>(ChangeEventType);
