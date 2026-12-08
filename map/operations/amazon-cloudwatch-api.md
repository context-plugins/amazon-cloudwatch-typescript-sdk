<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonCloudwatchApi — operations

Accessor: `client.amazonCloudwatchApi` · Source: `src/resources/amazon-cloudwatch-api.ts` · 28 operations · Request and error types: namespace `AmazonCloudwatchApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateDatasetKmsKey

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateDatasetKmsKey(request: AmazonCloudwatchApi.AssociateDatasetKmsKeyRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.AssociateDatasetKmsKeyError>`
- **Wire**: `POST /#AssociateDatasetKmsKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.AssociateDatasetKmsKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.AssociateDatasetKmsKeyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi` | `xAmzTargetAmazonCloudWatchAmazonCloudwatchApiApiSchema` | `src/models/xamz-target-amazon-cloud-watch-amazon-cloudwatch-api-api.ts` |

### describeAlarmContributors

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAlarmContributors(request: AmazonCloudwatchApi.DescribeAlarmContributorsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.DescribeAlarmContributorsError>`
- **Wire**: `POST /#DescribeAlarmContributors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.DescribeAlarmContributorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.DescribeAlarmContributorsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAlarmContributors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAlarmContributors` | `xAmzTargetDescribeAlarmContributorsSchema` | `src/models/xamz-target-describe-alarm-contributors.ts` |

### describeAlarmHistory

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAlarmHistory(request: AmazonCloudwatchApi.DescribeAlarmHistoryRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.DescribeAlarmHistoryError>`
- **Wire**: `POST /#DescribeAlarmHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.DescribeAlarmHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.DescribeAlarmHistoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAlarmHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAlarmHistory` | `xAmzTargetDescribeAlarmHistorySchema` | `src/models/xamz-target-describe-alarm-history.ts` |

### disableAlarmActions

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disableAlarmActions(request: AmazonCloudwatchApi.DisableAlarmActionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DisableAlarmActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AmazonCloudwatchApi.DisableAlarmActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableAlarmActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableAlarmActions` | `xAmzTargetDisableAlarmActionsSchema` | `src/models/xamz-target-disable-alarm-actions.ts` |

### disassociateDatasetKmsKey

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateDatasetKmsKey(request: AmazonCloudwatchApi.DisassociateDatasetKmsKeyRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.DisassociateDatasetKmsKeyError>`
- **Wire**: `POST /#DisassociateDatasetKmsKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.DisassociateDatasetKmsKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.DisassociateDatasetKmsKeyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateDatasetKmsKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateDatasetKmsKey` | `xAmzTargetDisassociateDatasetKmsKeySchema` | `src/models/xamz-target-disassociate-dataset-kms-key.ts` |

### enableAlarmActions

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `enableAlarmActions(request: AmazonCloudwatchApi.EnableAlarmActionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#EnableAlarmActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AmazonCloudwatchApi.EnableAlarmActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableAlarmActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableAlarmActions` | `xAmzTargetEnableAlarmActionsSchema` | `src/models/xamz-target-enable-alarm-actions.ts` |

### getDataset

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataset(request: AmazonCloudwatchApi.GetDatasetRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.GetDatasetError>`
- **Wire**: `POST /#GetDataset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.GetDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.GetDatasetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDataset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDataset` | `xAmzTargetGetDatasetSchema` | `src/models/xamz-target-get-dataset.ts` |

### getInsightRuleReport

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInsightRuleReport(request: AmazonCloudwatchApi.GetInsightRuleReportRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.GetInsightRuleReportError>`
- **Wire**: `POST /#GetInsightRuleReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.GetInsightRuleReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.GetInsightRuleReportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInsightRuleReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInsightRuleReport` | `xAmzTargetGetInsightRuleReportSchema` | `src/models/xamz-target-get-insight-rule-report.ts` |

### getMetricData

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricData(request: AmazonCloudwatchApi.GetMetricDataRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.GetMetricDataError>`
- **Wire**: `POST /#GetMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.GetMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.GetMetricDataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMetricData` | `xAmzTargetGetMetricDataSchema` | `src/models/xamz-target-get-metric-data.ts` |

### getMetricStatistics

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricStatistics(request: AmazonCloudwatchApi.GetMetricStatisticsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.GetMetricStatisticsError>`
- **Wire**: `POST /#GetMetricStatistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.GetMetricStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.GetMetricStatisticsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMetricStatistics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMetricStatistics` | `xAmzTargetGetMetricStatisticsSchema` | `src/models/xamz-target-get-metric-statistics.ts` |

### getMetricWidgetImage

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricWidgetImage(request: AmazonCloudwatchApi.GetMetricWidgetImageRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#GetMetricWidgetImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AmazonCloudwatchApi.GetMetricWidgetImageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMetricWidgetImage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMetricWidgetImage` | `xAmzTargetGetMetricWidgetImageSchema` | `src/models/xamz-target-get-metric-widget-image.ts` |

### listManagedInsightRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listManagedInsightRules(request: AmazonCloudwatchApi.ListManagedInsightRulesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.ListManagedInsightRulesError>`
- **Wire**: `POST /#ListManagedInsightRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.ListManagedInsightRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.ListManagedInsightRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListManagedInsightRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListManagedInsightRules` | `xAmzTargetListManagedInsightRulesSchema` | `src/models/xamz-target-list-managed-insight-rules.ts` |

### listTagsForResource

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource(request: AmazonCloudwatchApi.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTagsForResource1

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource1(request: AmazonCloudwatchApi.ListTagsForResource1Request, options?: RequestOptions): ApiPromise<ApplicationSignalsListTagsForResourceResponse, AmazonCloudwatchApi.ListTagsForResource1Error>`
- **Wire**: `GET /tags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApplicationSignalsListTagsForResourceResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.ListTagsForResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.ListTagsForResource1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `query` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationSignalsListTagsForResourceResponse` | `applicationSignalsListTagsForResourceResponseSchema` | `src/models/application-signals-list-tags-for-resource-response.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |

### listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi(request: AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest, options?: RequestOptions): ApiPromise<SyntheticsListTagsForResourceResponse, AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError>`
- **Wire**: `GET /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SyntheticsListTagsForResourceResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SyntheticsListTagsForResourceResponse` | `syntheticsListTagsForResourceResponseSchema` | `src/models/synthetics-list-tags-for-resource-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### putCompositeAlarm

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putCompositeAlarm(request: AmazonCloudwatchApi.PutCompositeAlarmRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.PutCompositeAlarmError>`
- **Wire**: `POST /#PutCompositeAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.PutCompositeAlarmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.PutCompositeAlarmRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutCompositeAlarm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutCompositeAlarm` | `xAmzTargetPutCompositeAlarmSchema` | `src/models/xamz-target-put-composite-alarm.ts` |

### putLogAlarm

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putLogAlarm(request: AmazonCloudwatchApi.PutLogAlarmRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.PutLogAlarmError>`
- **Wire**: `POST /#PutLogAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.PutLogAlarmError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.PutLogAlarmRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutLogAlarm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutLogAlarm` | `xAmzTargetPutLogAlarmSchema` | `src/models/xamz-target-put-log-alarm.ts` |

### putManagedInsightRules

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putManagedInsightRules(request: AmazonCloudwatchApi.PutManagedInsightRulesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.PutManagedInsightRulesError>`
- **Wire**: `POST /#PutManagedInsightRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.PutManagedInsightRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.PutManagedInsightRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutManagedInsightRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutManagedInsightRules` | `xAmzTargetPutManagedInsightRulesSchema` | `src/models/xamz-target-put-managed-insight-rules.ts` |

### putMetricAlarm2

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putMetricAlarm2(request: AmazonCloudwatchApi.PutMetricAlarm2Request, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.PutMetricAlarm2Error>`
- **Wire**: `POST /#PutMetricAlarm`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.PutMetricAlarm2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.PutMetricAlarm2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutMetricAlarm` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutMetricAlarm` | `xAmzTargetPutMetricAlarmSchema` | `src/models/xamz-target-put-metric-alarm.ts` |

### putMetricData

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putMetricData(request: AmazonCloudwatchApi.PutMetricDataRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.PutMetricDataError>`
- **Wire**: `POST /#PutMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.PutMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.PutMetricDataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutMetricData` | `xAmzTargetPutMetricDataSchema` | `src/models/xamz-target-put-metric-data.ts` |

### setAlarmState

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setAlarmState(request: AmazonCloudwatchApi.SetAlarmStateRequest, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.SetAlarmStateError>`
- **Wire**: `POST /#SetAlarmState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.SetAlarmStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.SetAlarmStateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetAlarmState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetAlarmState` | `xAmzTargetSetAlarmStateSchema` | `src/models/xamz-target-set-alarm-state.ts` |

### tagResource

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request: AmazonCloudwatchApi.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error429"` [429] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### tagResource1

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource1(request: AmazonCloudwatchApi.TagResource1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonCloudwatchApi.TagResource1Error>`
- **Wire**: `PUT /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.TagResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"tooManyTagsException"` [400] `TooManyTagsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.TagResource1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |
| `TooManyTagsException` | `tooManyTagsExceptionSchema` | `src/models/too-many-tags-exception.ts` |

### tagResourceAmazonCloudWatchAmazonCloudwatchApiApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError>`
- **Wire**: `POST /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs(request?: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError>`
- **Wire**: `POST /tag-resource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsServiceQuotaExceededException"` [402] `ApplicationSignalsServiceQuotaExceededException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagResourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagResourceRequest` | `tagResourceRequestSchema` | `src/models/tag-resource-request.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsServiceQuotaExceededException` | `applicationSignalsServiceQuotaExceededExceptionSchema` | `src/models/application-signals-service-quota-exceeded-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |

### untagResource

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: AmazonCloudwatchApi.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonCloudwatchApi.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error429"` [429] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### untagResourceAmazonCloudWatchAmazonCloudwatchApiApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError>`
- **Wire**: `DELETE /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost(request?: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError>`
- **Wire**: `POST /untag-resource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UntagResourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UntagResourceRequest` | `untagResourceRequestSchema` | `src/models/untag-resource-request.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |

