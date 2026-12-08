import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryFieldSchema, type QueryField } from "./query-field.js";

export type GetQueryResultsOutput = {
  /**
   * The fields that the query returns data for. Fields are name-data type pairs, such as
   * availability_score-float.
   */
  fields: QueryField[];
  /**
   * The data results that the query returns. Data is returned in arrays, aligned with the Fields
   * for the query, which creates a repository of Amazon CloudWatch Internet Monitor information for
   * your application. Then, you can filter the information in the repository by using
   * FilterParameters that you define.
   */
  data: string[][];
  /** The token for the next set of results. You receive this token from a previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryResultsOutputSchema: Schema<GetQueryResultsOutput> = s.object<GetQueryResultsOutput>(
  {
    fields: s.array(s.lazy(() => queryFieldSchema)),
    data: s.array(s.array(s.string())),
    nextToken: s.optional(s.string()),
    _keysMap: {
      fields: "Fields",
      data: "Data",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
