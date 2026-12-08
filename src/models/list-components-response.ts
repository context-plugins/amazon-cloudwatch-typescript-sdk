import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationComponentSchema, type ApplicationComponent } from "./application-component.js";

export type ListComponentsResponse = {
  /** The list of application components. */
  applicationComponentList?: ApplicationComponent[];
  /** The token to request the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentsResponseSchema: Schema<ListComponentsResponse> = s.object<ListComponentsResponse>(
  {
    applicationComponentList: s.optional(s.array(s.lazy(() => applicationComponentSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      applicationComponentList: "ApplicationComponentList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
