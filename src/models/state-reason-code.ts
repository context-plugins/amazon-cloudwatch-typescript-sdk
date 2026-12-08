import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If the canary creation or update failed, this field displays the reason code. */
export const StateReasonCode = {
  InvalidPermissions: "INVALID_PERMISSIONS",
  CreatePending: "CREATE_PENDING",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  UpdatePending: "UPDATE_PENDING",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  RollbackComplete: "ROLLBACK_COMPLETE",
  RollbackFailed: "ROLLBACK_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
  SyncDeleteInProgress: "SYNC_DELETE_IN_PROGRESS",
} as const;
export type StateReasonCode = (typeof StateReasonCode)[keyof typeof StateReasonCode] | (string & {});

export const stateReasonCodeSchema: EnumSchema<StateReasonCode> = s.enumOf<StateReasonCode>(StateReasonCode);
