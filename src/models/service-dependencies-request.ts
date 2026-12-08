import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceDependenciesRequest = {
  /**
   * Use this field to specify which service you want to retrieve information for. You must specify
   * at least the Type, Name, and Environment attributes. This is a string-to-string map. It can
   * include the following fields. Type designates the type of object this is. ResourceType
   * specifies the type of the resource. This field is used only when the value of the Type field is
   * Resource or AWS::Resource. Name specifies the name of the object. This is used only if the
   * value of the Type field is Service, RemoteService, or AWS::Service. Identifier identifies the
   * resource objects of this resource. This is us
   */
  keyAttributes: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDependenciesRequestSchema: Schema<ServiceDependenciesRequest> =
  s.object<ServiceDependenciesRequest>(
    {
      keyAttributes: s.record(s.string(), s.string()),
      _keysMap: {
        keyAttributes: "KeyAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
