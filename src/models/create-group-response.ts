import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";

export type CreateGroupResponse = {
  group?: Group;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupResponseSchema: Schema<CreateGroupResponse> = s.object<CreateGroupResponse>(
  {
    group: s.optional(s.lazy(() => groupSchema)),
    _keysMap: {
      group: "Group",
    },
  },
  { additionalProperties: s.json() },
);
