import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logPatternSchema, type LogPattern } from "./log-pattern.js";

export type CreateLogPatternResponse = {
  logPattern?: LogPattern;
  /** The name of the resource group. */
  resourceGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLogPatternResponseSchema: Schema<CreateLogPatternResponse> =
  s.object<CreateLogPatternResponse>(
    {
      logPattern: s.optional(s.lazy(() => logPatternSchema)),
      resourceGroupName: s.optional(s.string()),
      _keysMap: {
        logPattern: "LogPattern",
        resourceGroupName: "ResourceGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
