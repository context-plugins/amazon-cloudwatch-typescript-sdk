import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogsEntity = {
  /**
   * The attributes of the entity which identify the specific entity, as a list of key-value pairs.
   * Entities with the same keyAttributes are considered to be the same entity. There are five
   * allowed attributes (key names): Type, ResourceType, Identifier Name, and Environment. For
   * details about how to use the key attributes, see How to add related information to telemetry in
   * the CloudWatch User Guide.
   */
  keyAttributes?: Record<string, string>;
  /**
   * Additional attributes of the entity that are not used to specify the identity of the entity. A
   * list of key-value pairs. For details about how to use the attributes, see How to add related
   * information to telemetry in the CloudWatch User Guide.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logsEntitySchema: Schema<LogsEntity> = s.object<LogsEntity>(
  {
    keyAttributes: s.optional(s.record(s.string(), s.string())),
    attributes: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
