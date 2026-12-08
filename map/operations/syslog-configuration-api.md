<!-- Generated file — do not edit; regenerated with the SDK. -->

# SyslogConfigurationApi — operations

Accessor: `client.syslogConfigurationApi` · Source: `src/resources/syslog-configuration-api.ts` · 3 operations · Request and error types: namespace `SyslogConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSyslogConfiguration

- **Signature**: `deleteSyslogConfiguration(request: SyslogConfigurationApi.DeleteSyslogConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, SyslogConfigurationApi.DeleteSyslogConfigurationError>`
- **Wire**: `POST /#DeleteSyslogConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SyslogConfigurationApi.DeleteSyslogConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyslogConfigurationApi.DeleteSyslogConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchSyslogConfigurationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchSyslogConfigurationApi` | `xAmzTargetAmazonCloudWatchSyslogConfigurationApiSchema` | `src/models/xamz-target-amazon-cloud-watch-syslog-configuration-api.ts` |

### listSyslogConfigurations

- **Signature**: `listSyslogConfigurations(request: SyslogConfigurationApi.ListSyslogConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, SyslogConfigurationApi.ListSyslogConfigurationsError>`
- **Wire**: `POST /#ListSyslogConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SyslogConfigurationApi.ListSyslogConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyslogConfigurationApi.ListSyslogConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSyslogConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSyslogConfigurations` | `xAmzTargetListSyslogConfigurationsSchema` | `src/models/xamz-target-list-syslog-configurations.ts` |

### putSyslogConfiguration

- **Signature**: `putSyslogConfiguration(request: SyslogConfigurationApi.PutSyslogConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, SyslogConfigurationApi.PutSyslogConfigurationError>`
- **Wire**: `POST /#PutSyslogConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SyslogConfigurationApi.PutSyslogConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyslogConfigurationApi.PutSyslogConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutSyslogConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutSyslogConfiguration` | `xAmzTargetPutSyslogConfigurationSchema` | `src/models/xamz-target-put-syslog-configuration.ts` |

