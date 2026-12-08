import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Entity = {
  /**
   * The attributes of the entity which identify the specific entity, as a list of key-value pairs.
   * Entities with the same KeyAttributes are considered to be the same entity. For an entity to be
   * valid, the KeyAttributes must exist and be formatted correctly. There are five allowed
   * attributes (key names): Type, ResourceType, Identifier, Name, and Environment. For details
   * about how to use the key attributes to specify an entity, see How to add related information to
   * telemetry in the CloudWatch User Guide.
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

export const entitySchema: Schema<Entity> = s.object<Entity>(
  {
    keyAttributes: s.optional(s.record(s.string(), s.string())),
    attributes: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      keyAttributes: "KeyAttributes",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
