<!-- Generated file — do not edit; regenerated with the SDK. -->

# InsightRuleApi — operations

Accessor: `client.insightRuleApi` · Source: `src/resources/insight-rule-api.ts` · 5 operations · Request and error types: namespace `InsightRuleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteInsightRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInsightRules(request: InsightRuleApi.DeleteInsightRulesRequest, options?: RequestOptions): ApiPromise<undefined, InsightRuleApi.DeleteInsightRulesError>`
- **Wire**: `POST /#DeleteInsightRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `InsightRuleApi.DeleteInsightRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightRuleApi.DeleteInsightRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchInsightRuleApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchInsightRuleApi` | `xAmzTargetAmazonCloudWatchInsightRuleApiSchema` | `src/models/xamz-target-amazon-cloud-watch-insight-rule-api.ts` |

### describeInsightRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeInsightRules(request: InsightRuleApi.DescribeInsightRulesRequest, options?: RequestOptions): ApiPromise<undefined, InsightRuleApi.DescribeInsightRulesError>`
- **Wire**: `POST /#DescribeInsightRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `InsightRuleApi.DescribeInsightRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightRuleApi.DescribeInsightRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInsightRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInsightRules` | `xAmzTargetDescribeInsightRulesSchema` | `src/models/xamz-target-describe-insight-rules.ts` |

### disableInsightRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disableInsightRules(request: InsightRuleApi.DisableInsightRulesRequest, options?: RequestOptions): ApiPromise<undefined, InsightRuleApi.DisableInsightRulesError>`
- **Wire**: `POST /#DisableInsightRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `InsightRuleApi.DisableInsightRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightRuleApi.DisableInsightRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableInsightRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableInsightRules` | `xAmzTargetDisableInsightRulesSchema` | `src/models/xamz-target-disable-insight-rules.ts` |

### enableInsightRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `enableInsightRules(request: InsightRuleApi.EnableInsightRulesRequest, options?: RequestOptions): ApiPromise<undefined, InsightRuleApi.EnableInsightRulesError>`
- **Wire**: `POST /#EnableInsightRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `InsightRuleApi.EnableInsightRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightRuleApi.EnableInsightRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableInsightRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableInsightRules` | `xAmzTargetEnableInsightRulesSchema` | `src/models/xamz-target-enable-insight-rules.ts` |

### putInsightRule

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putInsightRule(request: InsightRuleApi.PutInsightRuleRequest, options?: RequestOptions): ApiPromise<undefined, InsightRuleApi.PutInsightRuleError>`
- **Wire**: `POST /#PutInsightRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `InsightRuleApi.PutInsightRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightRuleApi.PutInsightRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutInsightRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutInsightRule` | `xAmzTargetPutInsightRuleSchema` | `src/models/xamz-target-put-insight-rule.ts` |

