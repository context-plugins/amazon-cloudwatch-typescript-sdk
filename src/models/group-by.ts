import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how to group the log groups in the summary. */
export const GroupBy = {
  DataSourceNameTypeAndFormat: "DATA_SOURCE_NAME_TYPE_AND_FORMAT",
  DataSourceNameAndType: "DATA_SOURCE_NAME_AND_TYPE",
} as const;
export type GroupBy = (typeof GroupBy)[keyof typeof GroupBy] | (string & {});

export const groupBySchema: EnumSchema<GroupBy> = s.enumOf<GroupBy>(GroupBy);
