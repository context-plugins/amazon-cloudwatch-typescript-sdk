import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The configuration of the workload tier. */
export const TierAmazonCloudWatchWorkloadApi = {
  Custom: "CUSTOM",
  Default: "DEFAULT",
  DotNetCore: "DOT_NET_CORE",
  DotNetWorker: "DOT_NET_WORKER",
  DotNetWebTier: "DOT_NET_WEB_TIER",
  DotNetWeb: "DOT_NET_WEB",
  SqlServer: "SQL_SERVER",
  SqlServerAlwaysonAvailabilityGroup: "SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP",
  Mysql: "MYSQL",
  Postgresql: "POSTGRESQL",
  JavaJmx: "JAVA_JMX",
  Oracle: "ORACLE",
  SapHanaMultiNode: "SAP_HANA_MULTI_NODE",
  SapHanaSingleNode: "SAP_HANA_SINGLE_NODE",
  SapHanaHighAvailability: "SAP_HANA_HIGH_AVAILABILITY",
  SapAseSingleNode: "SAP_ASE_SINGLE_NODE",
  SapAseHighAvailability: "SAP_ASE_HIGH_AVAILABILITY",
  SqlServerFailoverClusterInstance: "SQL_SERVER_FAILOVER_CLUSTER_INSTANCE",
  Sharepoint: "SHAREPOINT",
  ActiveDirectory: "ACTIVE_DIRECTORY",
  SapNetweaverStandard: "SAP_NETWEAVER_STANDARD",
  SapNetweaverDistributed: "SAP_NETWEAVER_DISTRIBUTED",
  SapNetweaverHighAvailability: "SAP_NETWEAVER_HIGH_AVAILABILITY",
} as const;
export type TierAmazonCloudWatchWorkloadApi =
  | (typeof TierAmazonCloudWatchWorkloadApi)[keyof typeof TierAmazonCloudWatchWorkloadApi]
  | (string & {});

export const tierAmazonCloudWatchWorkloadApiSchema: EnumSchema<TierAmazonCloudWatchWorkloadApi> =
  s.enumOf<TierAmazonCloudWatchWorkloadApi>(TierAmazonCloudWatchWorkloadApi);
