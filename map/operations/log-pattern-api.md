<!-- Generated file — do not edit; regenerated with the SDK. -->

# LogPatternApi — operations

Accessor: `client.logPatternApi` · Source: `src/resources/log-pattern-api.ts` · 5 operations · Request and error types: namespace `LogPatternApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLogPattern

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createLogPattern(request: LogPatternApi.CreateLogPatternRequestParams, options?: RequestOptions): ApiPromise<undefined, LogPatternApi.CreateLogPatternError>`
- **Wire**: `POST /#CreateLogPattern`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogPatternApi.CreateLogPatternError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogPatternApi.CreateLogPatternRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchLogPatternApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchLogPatternApi` | `xAmzTargetAmazonCloudWatchLogPatternApiSchema` | `src/models/xamz-target-amazon-cloud-watch-log-pattern-api.ts` |

### deleteLogPattern

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteLogPattern(request: LogPatternApi.DeleteLogPatternRequestParams, options?: RequestOptions): ApiPromise<undefined, LogPatternApi.DeleteLogPatternError>`
- **Wire**: `POST /#DeleteLogPattern`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogPatternApi.DeleteLogPatternError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogPatternApi.DeleteLogPatternRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLogPattern` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLogPattern` | `xAmzTargetDeleteLogPatternSchema` | `src/models/xamz-target-delete-log-pattern.ts` |

### describeLogPattern

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeLogPattern(request: LogPatternApi.DescribeLogPatternRequestParams, options?: RequestOptions): ApiPromise<undefined, LogPatternApi.DescribeLogPatternError>`
- **Wire**: `POST /#DescribeLogPattern`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogPatternApi.DescribeLogPatternError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogPatternApi.DescribeLogPatternRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLogPattern` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLogPattern` | `xAmzTargetDescribeLogPatternSchema` | `src/models/xamz-target-describe-log-pattern.ts` |

### listLogPatterns

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLogPatterns(request: LogPatternApi.ListLogPatternsRequestParams, options?: RequestOptions): ApiPromise<undefined, LogPatternApi.ListLogPatternsError>`
- **Wire**: `POST /#ListLogPatterns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogPatternApi.ListLogPatternsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogPatternApi.ListLogPatternsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLogPatterns` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLogPatterns` | `xAmzTargetListLogPatternsSchema` | `src/models/xamz-target-list-log-patterns.ts` |

### updateLogPattern

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateLogPattern(request: LogPatternApi.UpdateLogPatternRequestParams, options?: RequestOptions): ApiPromise<undefined, LogPatternApi.UpdateLogPatternError>`
- **Wire**: `POST /#UpdateLogPattern`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogPatternApi.UpdateLogPatternError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogPatternApi.UpdateLogPatternRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLogPattern` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLogPattern` | `xAmzTargetUpdateLogPatternSchema` | `src/models/xamz-target-update-log-pattern.ts` |

