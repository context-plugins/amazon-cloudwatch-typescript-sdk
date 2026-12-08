<!-- Generated file — do not edit; regenerated with the SDK. -->

# AlarmMuteRule — operations

Accessor: `client.alarmMuteRule` · Source: `src/resources/alarm-mute-rule.ts` · 4 operations · Request and error types: namespace `AlarmMuteRule`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAlarmMuteRule

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAlarmMuteRule(request: AlarmMuteRule.DeleteAlarmMuteRuleRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DeleteAlarmMuteRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AlarmMuteRule.DeleteAlarmMuteRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchAlarmMuteRuleApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchAlarmMuteRuleApi` | `xAmzTargetAmazonCloudWatchAlarmMuteRuleApiSchema` | `src/models/xamz-target-amazon-cloud-watch-alarm-mute-rule-api.ts` |

### getAlarmMuteRule

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAlarmMuteRule(request: AlarmMuteRule.GetAlarmMuteRuleRequest, options?: RequestOptions): ApiPromise<undefined, AlarmMuteRule.GetAlarmMuteRuleError>`
- **Wire**: `POST /#GetAlarmMuteRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AlarmMuteRule.GetAlarmMuteRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AlarmMuteRule.GetAlarmMuteRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAlarmMuteRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAlarmMuteRule` | `xAmzTargetGetAlarmMuteRuleSchema` | `src/models/xamz-target-get-alarm-mute-rule.ts` |

### listAlarmMuteRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAlarmMuteRules(request: AlarmMuteRule.ListAlarmMuteRulesRequest, options?: RequestOptions): ApiPromise<undefined, AlarmMuteRule.ListAlarmMuteRulesError>`
- **Wire**: `POST /#ListAlarmMuteRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AlarmMuteRule.ListAlarmMuteRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AlarmMuteRule.ListAlarmMuteRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAlarmMuteRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAlarmMuteRules` | `xAmzTargetListAlarmMuteRulesSchema` | `src/models/xamz-target-list-alarm-mute-rules.ts` |

### putAlarmMuteRule

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAlarmMuteRule(request: AlarmMuteRule.PutAlarmMuteRuleRequest, options?: RequestOptions): ApiPromise<undefined, AlarmMuteRule.PutAlarmMuteRuleError>`
- **Wire**: `POST /#PutAlarmMuteRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AlarmMuteRule.PutAlarmMuteRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AlarmMuteRule.PutAlarmMuteRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAlarmMuteRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAlarmMuteRule` | `xAmzTargetPutAlarmMuteRuleSchema` | `src/models/xamz-target-put-alarm-mute-rule.ts` |

