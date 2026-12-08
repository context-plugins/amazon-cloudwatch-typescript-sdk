import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSchema, type Import } from "./import.js";

export type DescribeImportTasksResponse = {
  /** The list of import tasks that match the request filters. */
  imports?: Import[];
  /**
   * The token to use when requesting the next set of results. Not present if there are no
   * additional results to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportTasksResponseSchema: Schema<DescribeImportTasksResponse> =
  s.object<DescribeImportTasksResponse>(
    {
      imports: s.optional(s.array(s.lazy(() => importSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
