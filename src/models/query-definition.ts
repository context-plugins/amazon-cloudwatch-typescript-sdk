import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryLanguageSchema, type QueryLanguage } from "./query-language.js";
import { queryParameterSchema, type QueryParameter } from "./query-parameter.js";

export type QueryDefinition = {
  /**
   * The query language used for this query. For more information about the query languages that
   * CloudWatch Logs supports, see Supported query languages.
   */
  queryLanguage?: QueryLanguage;
  /** The unique ID of the query definition. */
  queryDefinitionId?: string;
  /** The name of the query definition. */
  name?: string;
  /**
   * The query string to use for this definition. For more information, see CloudWatch Logs Insights
   * Query Syntax.
   */
  queryString?: string;
  /** The date that the query definition was most recently modified. */
  lastModified?: number;
  /**
   * If this query definition contains a list of log groups that it is limited to, that list appears
   * here.
   */
  logGroupNames?: string[];
  /**
   * If this query definition contains a list of query parameters that define placeholder variables
   * for the query string, that list appears here.
   */
  parameters?: QueryParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryDefinitionSchema: Schema<QueryDefinition> = s.object<QueryDefinition>(
  {
    queryLanguage: s.optional(s.lazy(() => queryLanguageSchema)),
    queryDefinitionId: s.optional(s.string()),
    name: s.optional(s.string()),
    queryString: s.optional(s.string()),
    lastModified: s.optional(s.int()),
    logGroupNames: s.optional(s.array(s.string())),
    parameters: s.optional(s.array(s.lazy(() => queryParameterSchema))),
  },
  { additionalProperties: s.json() },
);
