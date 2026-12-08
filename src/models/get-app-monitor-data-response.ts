import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAppMonitorDataResponse = {
  /** The events that RUM collected that match your request. */
  events?: string[];
  /** A token that you can use in a subsequent operation to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAppMonitorDataResponseSchema: Schema<GetAppMonitorDataResponse> =
  s.object<GetAppMonitorDataResponse>(
    {
      events: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        events: "Events",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
