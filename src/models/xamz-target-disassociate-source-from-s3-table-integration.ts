import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateSourceFromS3TableIntegration = {
  Logs20140328DisassociateSourceFromS3TableIntegration:
    "Logs_20140328.DisassociateSourceFromS3TableIntegration",
} as const;
export type XAmzTargetDisassociateSourceFromS3TableIntegration =
  | (typeof XAmzTargetDisassociateSourceFromS3TableIntegration)[keyof typeof XAmzTargetDisassociateSourceFromS3TableIntegration]
  | (string & {});

export const xAmzTargetDisassociateSourceFromS3TableIntegrationSchema: EnumSchema<XAmzTargetDisassociateSourceFromS3TableIntegration> =
  s.enumOf<XAmzTargetDisassociateSourceFromS3TableIntegration>(
    XAmzTargetDisassociateSourceFromS3TableIntegration,
  );
