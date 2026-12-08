import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldsDataSchema, type FieldsData } from "./fields-data.js";
import {
  internalStreamingExceptionSchema,
  type InternalStreamingException,
} from "./internal-streaming-exception.js";

/** Exactly one member is set. */
export type GetLogObjectResponseStream = {
  fields?: FieldsData;
  internalStreamingException?: InternalStreamingException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogObjectResponseStreamSchema: Schema<GetLogObjectResponseStream> =
  s.object<GetLogObjectResponseStream>(
    {
      fields: s.optional(s.lazy(() => fieldsDataSchema)),
      internalStreamingException: s.optional(s.lazy(() => internalStreamingExceptionSchema)),
      _keysMap: {
        internalStreamingException: "InternalStreamingException",
      },
    },
    { additionalProperties: s.json() },
  );
