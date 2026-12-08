import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccountPolicyApi } from "./resources/account-policy-api.js";
import { AlarmMuteRule } from "./resources/alarm-mute-rule.js";
import { Alarms } from "./resources/alarms.js";
import { AmazonCloudwatchApi } from "./resources/amazon-cloudwatch-api.js";
import { AnomalyDetectorApi } from "./resources/anomaly-detector-api.js";
import { Application } from "./resources/application.js";
import { AppmonitorApi } from "./resources/appmonitor-api.js";
import { CanaryApi } from "./resources/canary-api.js";
import { Component } from "./resources/component.js";
import { Dashboards } from "./resources/dashboards.js";
import { DataProtectionPolicy } from "./resources/data-protection-policy.js";
import { DeliveryApi } from "./resources/delivery-api.js";
import { DeliveryDestinationApi } from "./resources/delivery-destination-api.js";
import { DeliveryDestinationPolicy } from "./resources/delivery-destination-policy.js";
import { DeliverySourceApi } from "./resources/delivery-source-api.js";
import { DestinationApi } from "./resources/destination-api.js";
import { ExportTaskApi } from "./resources/export-task-api.js";
import { GroupApi } from "./resources/group-api.js";
import { ImportTask } from "./resources/import-task.js";
import { IndexPolicyApi } from "./resources/index-policy-api.js";
import { InsightRuleApi } from "./resources/insight-rule-api.js";
import { Integration } from "./resources/integration.js";
import { LogAnomalyDetector } from "./resources/log-anomaly-detector.js";
import { LogGroupApi } from "./resources/log-group-api.js";
import { LogPatternApi } from "./resources/log-pattern-api.js";
import { LogStreamApi } from "./resources/log-stream-api.js";
import { LookupTableApi } from "./resources/lookup-table-api.js";
import { MetricFilterApi } from "./resources/metric-filter-api.js";
import { MetricStream } from "./resources/metric-stream.js";
import { Metrics } from "./resources/metrics.js";
import { Metricsdestination } from "./resources/metricsdestination.js";
import { Monitors } from "./resources/monitors.js";
import { Operations } from "./resources/operations.js";
import { OTelEnrichment } from "./resources/otel-enrichment.js";
import { PolicyApi } from "./resources/policy-api.js";
import { ProblemApi } from "./resources/problem-api.js";
import { QueryDefinitionApi } from "./resources/query-definition-api.js";
import { Query } from "./resources/query.js";
import { ResourceMetricsConfigurationApi } from "./resources/resource-metrics-configuration-api.js";
import { ResourcePolicyApi } from "./resources/resource-policy-api.js";
import { ScheduledQuery } from "./resources/scheduled-query.js";
import { Slo } from "./resources/slo.js";
import { SourceApi } from "./resources/source-api.js";
import { SubscriptionFilterApi } from "./resources/subscription-filter-api.js";
import { SyslogConfigurationApi } from "./resources/syslog-configuration-api.js";
import { Transformer } from "./resources/transformer.js";
import { WorkloadApi } from "./resources/workload-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon CloudWatch. 3 operation(s).
 */
export class AmazonCloudwatchClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accountPolicyApi?: AccountPolicyApi;
  #alarmMuteRule?: AlarmMuteRule;
  #alarms?: Alarms;
  #amazonCloudwatchApi?: AmazonCloudwatchApi;
  #anomalyDetectorApi?: AnomalyDetectorApi;
  #application?: Application;
  #appmonitorApi?: AppmonitorApi;
  #canaryApi?: CanaryApi;
  #component?: Component;
  #dashboards?: Dashboards;
  #dataProtectionPolicy?: DataProtectionPolicy;
  #deliveryApi?: DeliveryApi;
  #deliveryDestinationApi?: DeliveryDestinationApi;
  #deliveryDestinationPolicy?: DeliveryDestinationPolicy;
  #deliverySourceApi?: DeliverySourceApi;
  #destinationApi?: DestinationApi;
  #exportTaskApi?: ExportTaskApi;
  #groupApi?: GroupApi;
  #importTask?: ImportTask;
  #indexPolicyApi?: IndexPolicyApi;
  #insightRuleApi?: InsightRuleApi;
  #integration?: Integration;
  #logAnomalyDetector?: LogAnomalyDetector;
  #logGroupApi?: LogGroupApi;
  #logPatternApi?: LogPatternApi;
  #logStreamApi?: LogStreamApi;
  #lookupTableApi?: LookupTableApi;
  #metricFilterApi?: MetricFilterApi;
  #metricStream?: MetricStream;
  #metrics?: Metrics;
  #metricsdestination?: Metricsdestination;
  #monitors?: Monitors;
  #oTelEnrichment?: OTelEnrichment;
  #operations?: Operations;
  #policyApi?: PolicyApi;
  #problemApi?: ProblemApi;
  #query?: Query;
  #queryDefinitionApi?: QueryDefinitionApi;
  #resourceMetricsConfigurationApi?: ResourceMetricsConfigurationApi;
  #resourcePolicyApi?: ResourcePolicyApi;
  #scheduledQuery?: ScheduledQuery;
  #slo?: Slo;
  #sourceApi?: SourceApi;
  #subscriptionFilterApi?: SubscriptionFilterApi;
  #syslogConfigurationApi?: SyslogConfigurationApi;
  #transformer?: Transformer;
  #workloadApi?: WorkloadApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLOUDWATCH_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCloudwatchClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accountPolicyApi(): AccountPolicyApi {
    return (this.#accountPolicyApi ??= new AccountPolicyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get alarmMuteRule(): AlarmMuteRule {
    return (this.#alarmMuteRule ??= new AlarmMuteRule(this.#rawClient, this.#servers, this.#auth));
  }

  get alarms(): Alarms {
    return (this.#alarms ??= new Alarms(this.#rawClient, this.#servers, this.#auth));
  }

  get amazonCloudwatchApi(): AmazonCloudwatchApi {
    return (this.#amazonCloudwatchApi ??= new AmazonCloudwatchApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get anomalyDetectorApi(): AnomalyDetectorApi {
    return (this.#anomalyDetectorApi ??= new AnomalyDetectorApi(this.#rawClient, this.#servers, this.#auth));
  }

  get application(): Application {
    return (this.#application ??= new Application(this.#rawClient, this.#servers, this.#auth));
  }

  get appmonitorApi(): AppmonitorApi {
    return (this.#appmonitorApi ??= new AppmonitorApi(this.#rawClient, this.#servers, this.#auth));
  }

  get canaryApi(): CanaryApi {
    return (this.#canaryApi ??= new CanaryApi(this.#rawClient, this.#servers, this.#auth));
  }

  get component(): Component {
    return (this.#component ??= new Component(this.#rawClient, this.#servers, this.#auth));
  }

  get dashboards(): Dashboards {
    return (this.#dashboards ??= new Dashboards(this.#rawClient, this.#servers, this.#auth));
  }

  get dataProtectionPolicy(): DataProtectionPolicy {
    return (this.#dataProtectionPolicy ??= new DataProtectionPolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deliveryApi(): DeliveryApi {
    return (this.#deliveryApi ??= new DeliveryApi(this.#rawClient, this.#servers, this.#auth));
  }

  get deliveryDestinationApi(): DeliveryDestinationApi {
    return (this.#deliveryDestinationApi ??= new DeliveryDestinationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deliveryDestinationPolicy(): DeliveryDestinationPolicy {
    return (this.#deliveryDestinationPolicy ??= new DeliveryDestinationPolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deliverySourceApi(): DeliverySourceApi {
    return (this.#deliverySourceApi ??= new DeliverySourceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get destinationApi(): DestinationApi {
    return (this.#destinationApi ??= new DestinationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get exportTaskApi(): ExportTaskApi {
    return (this.#exportTaskApi ??= new ExportTaskApi(this.#rawClient, this.#servers, this.#auth));
  }

  get groupApi(): GroupApi {
    return (this.#groupApi ??= new GroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get importTask(): ImportTask {
    return (this.#importTask ??= new ImportTask(this.#rawClient, this.#servers, this.#auth));
  }

  get indexPolicyApi(): IndexPolicyApi {
    return (this.#indexPolicyApi ??= new IndexPolicyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get insightRuleApi(): InsightRuleApi {
    return (this.#insightRuleApi ??= new InsightRuleApi(this.#rawClient, this.#servers, this.#auth));
  }

  get integration(): Integration {
    return (this.#integration ??= new Integration(this.#rawClient, this.#servers, this.#auth));
  }

  get logAnomalyDetector(): LogAnomalyDetector {
    return (this.#logAnomalyDetector ??= new LogAnomalyDetector(this.#rawClient, this.#servers, this.#auth));
  }

  get logGroupApi(): LogGroupApi {
    return (this.#logGroupApi ??= new LogGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get logPatternApi(): LogPatternApi {
    return (this.#logPatternApi ??= new LogPatternApi(this.#rawClient, this.#servers, this.#auth));
  }

  get logStreamApi(): LogStreamApi {
    return (this.#logStreamApi ??= new LogStreamApi(this.#rawClient, this.#servers, this.#auth));
  }

  get lookupTableApi(): LookupTableApi {
    return (this.#lookupTableApi ??= new LookupTableApi(this.#rawClient, this.#servers, this.#auth));
  }

  get metricFilterApi(): MetricFilterApi {
    return (this.#metricFilterApi ??= new MetricFilterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get metricStream(): MetricStream {
    return (this.#metricStream ??= new MetricStream(this.#rawClient, this.#servers, this.#auth));
  }

  get metrics(): Metrics {
    return (this.#metrics ??= new Metrics(this.#rawClient, this.#servers, this.#auth));
  }

  get metricsdestination(): Metricsdestination {
    return (this.#metricsdestination ??= new Metricsdestination(this.#rawClient, this.#servers, this.#auth));
  }

  get monitors(): Monitors {
    return (this.#monitors ??= new Monitors(this.#rawClient, this.#servers, this.#auth));
  }

  get oTelEnrichment(): OTelEnrichment {
    return (this.#oTelEnrichment ??= new OTelEnrichment(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policyApi(): PolicyApi {
    return (this.#policyApi ??= new PolicyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get problemApi(): ProblemApi {
    return (this.#problemApi ??= new ProblemApi(this.#rawClient, this.#servers, this.#auth));
  }

  get query(): Query {
    return (this.#query ??= new Query(this.#rawClient, this.#servers, this.#auth));
  }

  get queryDefinitionApi(): QueryDefinitionApi {
    return (this.#queryDefinitionApi ??= new QueryDefinitionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get resourceMetricsConfigurationApi(): ResourceMetricsConfigurationApi {
    return (this.#resourceMetricsConfigurationApi ??= new ResourceMetricsConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get resourcePolicyApi(): ResourcePolicyApi {
    return (this.#resourcePolicyApi ??= new ResourcePolicyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get scheduledQuery(): ScheduledQuery {
    return (this.#scheduledQuery ??= new ScheduledQuery(this.#rawClient, this.#servers, this.#auth));
  }

  get slo(): Slo {
    return (this.#slo ??= new Slo(this.#rawClient, this.#servers, this.#auth));
  }

  get sourceApi(): SourceApi {
    return (this.#sourceApi ??= new SourceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get subscriptionFilterApi(): SubscriptionFilterApi {
    return (this.#subscriptionFilterApi ??= new SubscriptionFilterApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get syslogConfigurationApi(): SyslogConfigurationApi {
    return (this.#syslogConfigurationApi ??= new SyslogConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transformer(): Transformer {
    return (this.#transformer ??= new Transformer(this.#rawClient, this.#servers, this.#auth));
  }

  get workloadApi(): WorkloadApi {
    return (this.#workloadApi ??= new WorkloadApi(this.#rawClient, this.#servers, this.#auth));
  }
}
