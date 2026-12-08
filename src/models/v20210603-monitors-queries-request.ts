import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterParameterSchema, type FilterParameter } from "./filter-parameter.js";

export type V20210603MonitorsQueriesRequest = {
  /**
   * The timestamp that is the beginning of the period that you want to retrieve data for with your
   * query.
   */
  startTime: string;
  /**
   * The timestamp that is the end of the period that you want to retrieve data for with your query.
   */
  endTime: string;
  /**
   * The type of query to run. The following are the three types of queries that you can run using
   * the Internet Monitor query interface: MEASUREMENTS: Provides availability score, performance
   * score, total traffic, and round-trip times, at 5 minute intervals. TOP_LOCATIONS: Provides
   * availability score, performance score, total traffic, and time to first byte (TTFB)
   * information, for the top location and ASN combinations that you're monitoring, by traffic
   * volume. TOP_LOCATION_DETAILS: Provides TTFB for Amazon CloudFront, your current configuration,
   * and the best performing EC2 configuration, at 1 hour
   */
  queryType: string;
  /**
   * The FilterParameters field that you use with Amazon CloudWatch Internet Monitor queries is a
   * string the defines how you want a query to be filtered. The filter parameters that you can
   * specify depend on the query type, since each query type returns a different set of Internet
   * Monitor data. For more information about specifying filter parameters, see Using the Amazon
   * CloudWatch Internet Monitor query interface in the Amazon CloudWatch Internet Monitor User
   * Guide.
   */
  filterParameters?: FilterParameter[];
  /**
   * The account ID for an account that you've set up cross-account sharing for in Amazon CloudWatch
   * Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch Observability
   * Access Manager. For more information, see Internet Monitor cross-account observability in the
   * Amazon CloudWatch Internet Monitor User Guide.
   */
  linkedAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v20210603MonitorsQueriesRequestSchema: Schema<V20210603MonitorsQueriesRequest> =
  s.object<V20210603MonitorsQueriesRequest>(
    {
      startTime: s.string(),
      endTime: s.string(),
      queryType: s.string(),
      filterParameters: s.optional(s.array(s.lazy(() => filterParameterSchema))),
      linkedAccountId: s.optional(s.string()),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        queryType: "QueryType",
        filterParameters: "FilterParameters",
        linkedAccountId: "LinkedAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
