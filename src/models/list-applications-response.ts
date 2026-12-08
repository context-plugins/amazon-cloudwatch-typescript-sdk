import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationInfoSchema, type ApplicationInfo } from "./application-info.js";

export type ListApplicationsResponse = {
  /** The list of applications. */
  applicationInfoList?: ApplicationInfo[];
  /**
   * The token used to retrieve the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      applicationInfoList: s.optional(s.array(s.lazy(() => applicationInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationInfoList: "ApplicationInfoList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
