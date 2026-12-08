import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteByResourceArnsSchema,
  type BatchDeleteByResourceArns,
} from "./batch-delete-by-resource-arns.js";
import { batchDeleteScopeSchema, type BatchDeleteScope } from "./batch-delete-scope.js";

/** Exactly one member is set. */
export type BatchDeleteDeletionTarget = {
  scope?: BatchDeleteScope;
  resourceArns?: BatchDeleteByResourceArns;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDeletionTargetSchema: Schema<BatchDeleteDeletionTarget> =
  s.object<BatchDeleteDeletionTarget>(
    {
      scope: s.optional(s.lazy(() => batchDeleteScopeSchema)),
      resourceArns: s.optional(s.lazy(() => batchDeleteByResourceArnsSchema)),
      _keysMap: {
        scope: "Scope",
        resourceArns: "ResourceArns",
      },
    },
    { additionalProperties: s.json() },
  );
