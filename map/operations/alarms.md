<!-- Generated file — do not edit; regenerated with the SDK. -->

# Alarms — operations

Accessor: `client.alarms` · Source: `src/resources/alarms.ts` · 4 operations · Request and error types: namespace `Alarms`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAlarms

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAlarms(request: Alarms.DeleteAlarmsRequest, options?: RequestOptions): ApiPromise<undefined, Alarms.DeleteAlarmsError>`
- **Wire**: `POST /#DeleteAlarms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Alarms.DeleteAlarmsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.DeleteAlarmsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchAlarmsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchAlarmsApi` | `xAmzTargetAmazonCloudWatchAlarmsApiSchema` | `src/models/xamz-target-amazon-cloud-watch-alarms-api.ts` |

### describeAlarms

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAlarms(request: Alarms.DescribeAlarmsRequest, options?: RequestOptions): ApiPromise<undefined, Alarms.DescribeAlarmsError>`
- **Wire**: `POST /#DescribeAlarms`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Alarms.DescribeAlarmsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.DescribeAlarmsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAlarms` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAlarms` | `xAmzTargetDescribeAlarmsSchema` | `src/models/xamz-target-describe-alarms.ts` |

### describeAlarmsForMetric

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAlarmsForMetric(request: Alarms.DescribeAlarmsForMetricRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeAlarmsForMetric`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Alarms.DescribeAlarmsForMetricRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAlarmsForMetric` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAlarmsForMetric` | `xAmzTargetDescribeAlarmsForMetricSchema` | `src/models/xamz-target-describe-alarms-for-metric.ts` |

### putMetricAlarm

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putMetricAlarm(request: Alarms.PutMetricAlarmRequest, options?: RequestOptions): ApiPromise<undefined, Alarms.PutMetricAlarmError>`
- **Wire**: `POST /#PutMetricAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Alarms.PutMetricAlarmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alarms.PutMetricAlarmRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutMetricAlarm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutMetricAlarm` | `xAmzTargetPutMetricAlarmSchema` | `src/models/xamz-target-put-metric-alarm.ts` |

