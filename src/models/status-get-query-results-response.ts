import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the most recent running of the query. Possible values are Cancelled, Complete,
 * Failed, Running, Scheduled, Timeout, and Unknown. Queries time out after 60 minutes of runtime.
 * To avoid having your queries time out, reduce the time range being searched or partition your
 * query into a number of queries.
 */
export const StatusGetQueryResultsResponse = {
  Scheduled: "Scheduled",
  Running: "Running",
  Complete: "Complete",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Timeout: "Timeout",
  Unknown: "Unknown",
} as const;
export type StatusGetQueryResultsResponse =
  | (typeof StatusGetQueryResultsResponse)[keyof typeof StatusGetQueryResultsResponse]
  | (string & {});

export const statusGetQueryResultsResponseSchema: EnumSchema<StatusGetQueryResultsResponse> =
  s.enumOf<StatusGetQueryResultsResponse>(StatusGetQueryResultsResponse);
