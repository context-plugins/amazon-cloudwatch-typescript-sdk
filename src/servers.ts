import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonCloudWatchAlarmMuteRuleApi: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
  quaternary: (subPath: string) => UrlTemplate;
  defaultAmazonCloudWatchApplicationApi: (subPath: string) => UrlTemplate;
  defaultAmazonCloudWatchAppmonitorApi: (subPath: string) => UrlTemplate;
  defaultAmazonCloudWatchMonitorsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://logs.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonCloudWatchAlarmMuteRuleApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://monitoring.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://synthetics.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://oam.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  quaternary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://application-signals.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonCloudWatchApplicationApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://applicationinsights.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonCloudWatchAppmonitorApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://rum.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonCloudWatchMonitorsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://internetmonitor.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonCloudWatchAlarmMuteRuleApi: resolveBaseUrl(
      defaultAmazonCloudWatchAlarmMuteRuleApiServer(options),
    ),
    secondary: resolveBaseUrl(secondaryServer(options)),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
    quaternary: resolveBaseUrl(quaternaryServer(options)),
    defaultAmazonCloudWatchApplicationApi: resolveBaseUrl(
      defaultAmazonCloudWatchApplicationApiServer(options),
    ),
    defaultAmazonCloudWatchAppmonitorApi: resolveBaseUrl(defaultAmazonCloudWatchAppmonitorApiServer(options)),
    defaultAmazonCloudWatchMonitorsApi: resolveBaseUrl(defaultAmazonCloudWatchMonitorsApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonCloudWatchAlarmMuteRuleApi: (subPath) => ({
      baseUrl: base.defaultAmazonCloudWatchAlarmMuteRuleApi,
      subPath,
    }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
    quaternary: (subPath) => ({ baseUrl: base.quaternary, subPath }),
    defaultAmazonCloudWatchApplicationApi: (subPath) => ({
      baseUrl: base.defaultAmazonCloudWatchApplicationApi,
      subPath,
    }),
    defaultAmazonCloudWatchAppmonitorApi: (subPath) => ({
      baseUrl: base.defaultAmazonCloudWatchAppmonitorApi,
      subPath,
    }),
    defaultAmazonCloudWatchMonitorsApi: (subPath) => ({
      baseUrl: base.defaultAmazonCloudWatchMonitorsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonCloudWatchAlarmMuteRuleApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonCloudWatchAlarmMuteRuleApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonCloudWatchAlarmMuteRuleApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonCloudWatchAlarmMuteRuleApi.region.decode(
        options.serverOptions?.defaultAmazonCloudWatchAlarmMuteRuleApi?.region,
      ),
    },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}

function quaternaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.quaternary.baseUrl.decode(options.serverOptions?.quaternary?.baseUrl),
    variables: { region: serverSchemas.quaternary.region.decode(options.serverOptions?.quaternary?.region) },
  };
}

function defaultAmazonCloudWatchApplicationApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonCloudWatchApplicationApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonCloudWatchApplicationApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonCloudWatchApplicationApi.region.decode(
        options.serverOptions?.defaultAmazonCloudWatchApplicationApi?.region,
      ),
    },
  };
}

function defaultAmazonCloudWatchAppmonitorApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonCloudWatchAppmonitorApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonCloudWatchAppmonitorApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonCloudWatchAppmonitorApi.region.decode(
        options.serverOptions?.defaultAmazonCloudWatchAppmonitorApi?.region,
      ),
    },
  };
}

function defaultAmazonCloudWatchMonitorsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonCloudWatchMonitorsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonCloudWatchMonitorsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonCloudWatchMonitorsApi.region.decode(
        options.serverOptions?.defaultAmazonCloudWatchMonitorsApi?.region,
      ),
    },
  };
}
