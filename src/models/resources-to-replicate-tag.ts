import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourcesToReplicateTag = {
  LambdaFunction: "lambda-function",
} as const;
export type ResourcesToReplicateTag =
  | (typeof ResourcesToReplicateTag)[keyof typeof ResourcesToReplicateTag]
  | (string & {});

export const resourcesToReplicateTagSchema: EnumSchema<ResourcesToReplicateTag> =
  s.enumOf<ResourcesToReplicateTag>(ResourcesToReplicateTag);
