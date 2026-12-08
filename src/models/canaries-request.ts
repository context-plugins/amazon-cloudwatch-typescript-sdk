import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanariesRequest = {
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent operation to retrieve the next set of results.
   */
  nextToken?: string;
  /**
   * Specify this parameter to limit how many canaries are returned each time you use the
   * DescribeCanaries operation. If you omit this parameter, the default of 20 is used.
   */
  maxResults?: number;
  /**
   * Use this parameter to return only canaries that match the names that you specify here. You can
   * specify as many as five canary names. If you specify this parameter, the operation is
   * successful only if you have authorization to view all the canaries that you specify in your
   * request. If you do not have permission to view any of the canaries, the request fails with a
   * 403 response. You are required to use this parameter if you are logged on to a user or role
   * that has an IAM policy that restricts which canaries that you are allowed to view. For more
   * information, see Limiting a user to viewing specif
   */
  names?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canariesRequestSchema: Schema<CanariesRequest> = s.object<CanariesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    names: s.optional(s.array(s.string())),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      names: "Names",
    },
  },
  { additionalProperties: s.json() },
);
