import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DependencyConfig = {
  /**
   * This is a string-to-string map. It can include the following fields. Type designates the type
   * of object this is. ResourceType specifies the type of the resource. This field is used only
   * when the value of the Type field is Resource or AWS::Resource. Name specifies the name of the
   * object. This is used only if the value of the Type field is Service, RemoteService, or
   * AWS::Service. Identifier identifies the resource objects of this resource. This is used only if
   * the value of the Type field is Resource or AWS::Resource. Environment specifies the location
   * where this object is hosted, or what it belo
   */
  dependencyKeyAttributes: Record<string, string>;
  /** The name of the called operation in the dependency. */
  dependencyOperationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencyConfigSchema: Schema<DependencyConfig> = s.object<DependencyConfig>(
  {
    dependencyKeyAttributes: s.record(s.string(), s.string()),
    dependencyOperationName: s.string(),
    _keysMap: {
      dependencyKeyAttributes: "DependencyKeyAttributes",
      dependencyOperationName: "DependencyOperationName",
    },
  },
  { additionalProperties: s.json() },
);
