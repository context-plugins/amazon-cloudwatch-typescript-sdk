import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationComponentSchema, type ApplicationComponent } from "./application-component.js";

export type DescribeComponentResponse = {
  applicationComponent?: ApplicationComponent;
  /** The list of resource ARNs that belong to the component. */
  resourceList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComponentResponseSchema: Schema<DescribeComponentResponse> =
  s.object<DescribeComponentResponse>(
    {
      applicationComponent: s.optional(s.lazy(() => applicationComponentSchema)),
      resourceList: s.optional(s.array(s.string())),
      _keysMap: {
        applicationComponent: "ApplicationComponent",
        resourceList: "ResourceList",
      },
    },
    { additionalProperties: s.json() },
  );
