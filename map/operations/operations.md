<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 94 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateKmsKey

- **Signature**: `associateKmsKey(request: Operations.AssociateKmsKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociateKmsKeyError>`
- **Wire**: `POST /#AssociateKmsKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.AssociateKmsKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateKmsKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateKmsKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateKmsKey` | `xAmzTargetAssociateKmsKeySchema` | `src/models/xamz-target-associate-kms-key.ts` |

### associateResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateResource(request: Operations.AssociateResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateResourceError>`
- **Wire**: `PATCH /group/{GroupIdentifier}/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.AssociateResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsServiceQuotaExceededException"` [402] `SyntheticsServiceQuotaExceededException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateResourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupIdentifier` | `path` | `GroupIdentifier` | `string` | yes |
| `body` | `body` | — | `GroupAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupAssociateRequest` | `groupAssociateRequestSchema` | `src/models/group-associate-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsServiceQuotaExceededException` | `syntheticsServiceQuotaExceededExceptionSchema` | `src/models/synthetics-service-quota-exceeded-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### batchDeleteInstrumentationConfigurations

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteInstrumentationConfigurations(request?: Operations.BatchDeleteInstrumentationConfigurationsRequestParams, options?: RequestOptions): ApiPromise<BatchDeleteInstrumentationConfigurationsResponse, Operations.BatchDeleteInstrumentationConfigurationsError>`
- **Wire**: `POST /batch-delete-instrumentation-configurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteInstrumentationConfigurationsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.BatchDeleteInstrumentationConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDeleteInstrumentationConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchDeleteInstrumentationConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchDeleteInstrumentationConfigurationsRequest` | `batchDeleteInstrumentationConfigurationsRequestSchema` | `src/models/batch-delete-instrumentation-configurations-request.ts` |
| `BatchDeleteInstrumentationConfigurationsResponse` | `batchDeleteInstrumentationConfigurationsResponseSchema` | `src/models/batch-delete-instrumentation-configurations-response.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetServiceLevelObjectiveBudgetReport

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetServiceLevelObjectiveBudgetReport(request?: Operations.BatchGetServiceLevelObjectiveBudgetReportRequest, options?: RequestOptions): ApiPromise<BatchGetServiceLevelObjectiveBudgetReportOutput, Operations.BatchGetServiceLevelObjectiveBudgetReportError>`
- **Wire**: `POST /budget-report`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetServiceLevelObjectiveBudgetReportOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.BatchGetServiceLevelObjectiveBudgetReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetServiceLevelObjectiveBudgetReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BudgetReportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BudgetReportRequest` | `budgetReportRequestSchema` | `src/models/budget-report-request.ts` |
| `BatchGetServiceLevelObjectiveBudgetReportOutput` | `batchGetServiceLevelObjectiveBudgetReportOutputSchema` | `src/models/batch-get-service-level-objective-budget-report-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchUpdateExclusionWindows

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchUpdateExclusionWindows(request?: Operations.BatchUpdateExclusionWindowsRequest, options?: RequestOptions): ApiPromise<BatchUpdateExclusionWindowsOutput, Operations.BatchUpdateExclusionWindowsApiError>`
- **Wire**: `PATCH /exclusion-windows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateExclusionWindowsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.BatchUpdateExclusionWindowsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchUpdateExclusionWindowsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ExclusionWindowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExclusionWindowsRequest` | `exclusionWindowsRequestSchema` | `src/models/exclusion-windows-request.ts` |
| `BatchUpdateExclusionWindowsOutput` | `batchUpdateExclusionWindowsOutputSchema` | `src/models/batch-update-exclusion-windows-output.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createInstrumentationConfiguration

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createInstrumentationConfiguration(request?: Operations.CreateInstrumentationConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateInstrumentationConfigurationResponse, Operations.CreateInstrumentationConfigurationError>`
- **Wire**: `POST /create-instrumentation-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInstrumentationConfigurationResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.CreateInstrumentationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsConflictException"` [409] `ApplicationSignalsConflictException` · `"applicationSignalsServiceQuotaExceededException"` [402] `ApplicationSignalsServiceQuotaExceededException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateInstrumentationConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateInstrumentationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateInstrumentationConfigurationRequest` | `createInstrumentationConfigurationRequestSchema` | `src/models/create-instrumentation-configuration-request.ts` |
| `CreateInstrumentationConfigurationResponse` | `createInstrumentationConfigurationResponseSchema` | `src/models/create-instrumentation-configuration-response.ts` |
| `ApplicationSignalsConflictException` | `applicationSignalsConflictExceptionSchema` | `src/models/application-signals-conflict-exception.ts` |
| `ApplicationSignalsServiceQuotaExceededException` | `applicationSignalsServiceQuotaExceededExceptionSchema` | `src/models/application-signals-service-quota-exceeded-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createLink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createLink(request?: Operations.CreateLinkRequestParams, options?: RequestOptions): ApiPromise<CreateLinkOutput, Operations.CreateLinkError>`
- **Wire**: `POST /CreateLink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLinkOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.CreateLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamConflictException"` [409] `OamConflictException` · `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamServiceQuotaExceededException"` [429] `OamServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateLinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateLinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateLinkRequest` | `createLinkRequestSchema` | `src/models/create-link-request.ts` |
| `CreateLinkOutput` | `createLinkOutputSchema` | `src/models/create-link-output.ts` |
| `OamConflictException` | `oamConflictExceptionSchema` | `src/models/oam-conflict-exception.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamServiceQuotaExceededException` | `oamServiceQuotaExceededExceptionSchema` | `src/models/oam-service-quota-exceeded-exception.ts` |

### createSink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSink(request?: Operations.CreateSinkRequestParams, options?: RequestOptions): ApiPromise<CreateSinkOutput, Operations.CreateSinkError>`
- **Wire**: `POST /CreateSink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSinkOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.CreateSinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamConflictException"` [409] `OamConflictException` · `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamServiceQuotaExceededException"` [429] `OamServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateSinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateSinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSinkRequest` | `createSinkRequestSchema` | `src/models/create-sink-request.ts` |
| `CreateSinkOutput` | `createSinkOutputSchema` | `src/models/create-sink-output.ts` |
| `OamConflictException` | `oamConflictExceptionSchema` | `src/models/oam-conflict-exception.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamServiceQuotaExceededException` | `oamServiceQuotaExceededExceptionSchema` | `src/models/oam-service-quota-exceeded-exception.ts` |

### deleteGroupingConfiguration

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGroupingConfiguration(options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteGroupingConfigurationError>`
- **Wire**: `DELETE /grouping-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DeleteGroupingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsAccessDeniedException"` [403] `ApplicationSignalsAccessDeniedException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationSignalsAccessDeniedException` | `applicationSignalsAccessDeniedExceptionSchema` | `src/models/application-signals-access-denied-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteInstrumentationConfiguration

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInstrumentationConfiguration(request?: Operations.DeleteInstrumentationConfigurationRequestParams, options?: RequestOptions): ApiPromise<DeleteInstrumentationConfigurationResponse, Operations.DeleteInstrumentationConfigurationError>`
- **Wire**: `POST /delete-instrumentation-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteInstrumentationConfigurationResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DeleteInstrumentationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteInstrumentationConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteInstrumentationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteInstrumentationConfigurationRequest` | `deleteInstrumentationConfigurationRequestSchema` | `src/models/delete-instrumentation-configuration-request.ts` |
| `DeleteInstrumentationConfigurationResponse` | `deleteInstrumentationConfigurationResponseSchema` | `src/models/delete-instrumentation-configuration-response.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteLink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteLink(request?: Operations.DeleteLinkRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteLinkError>`
- **Wire**: `POST /DeleteLink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DeleteLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteLinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteLinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteLinkRequest` | `deleteLinkRequestSchema` | `src/models/delete-link-request.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### deleteRetentionPolicy

- **Signature**: `deleteRetentionPolicy(request: Operations.DeleteRetentionPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteRetentionPolicyError>`
- **Wire**: `POST /#DeleteRetentionPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DeleteRetentionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteRetentionPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRetentionPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRetentionPolicy` | `xAmzTargetDeleteRetentionPolicySchema` | `src/models/xamz-target-delete-retention-policy.ts` |

### deleteSink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSink(request?: Operations.DeleteSinkRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteSinkError>`
- **Wire**: `POST /DeleteSink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DeleteSinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamConflictException"` [409] `OamConflictException` · `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteSinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteSinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSinkRequest` | `deleteSinkRequestSchema` | `src/models/delete-sink-request.ts` |
| `OamConflictException` | `oamConflictExceptionSchema` | `src/models/oam-conflict-exception.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### describeCanaries2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeCanaries2(request?: Operations.DescribeCanaries2Request, options?: RequestOptions): ApiPromise<DescribeCanariesResponse, Operations.DescribeCanaries2Error>`
- **Wire**: `POST /canaries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeCanariesResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeCanaries2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeCanaries2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CanariesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanariesRequest` | `canariesRequestSchema` | `src/models/canaries-request.ts` |
| `DescribeCanariesResponse` | `describeCanariesResponseSchema` | `src/models/describe-canaries-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### describeCanariesLastRun2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeCanariesLastRun2(request?: Operations.DescribeCanariesLastRun2Request, options?: RequestOptions): ApiPromise<DescribeCanariesLastRunResponse, Operations.DescribeCanariesLastRun2Error>`
- **Wire**: `POST /canaries/last-run`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeCanariesLastRunResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeCanariesLastRun2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeCanariesLastRun2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CanariesLastRunRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanariesLastRunRequest` | `canariesLastRunRequestSchema` | `src/models/canaries-last-run-request.ts` |
| `DescribeCanariesLastRunResponse` | `describeCanariesLastRunResponseSchema` | `src/models/describe-canaries-last-run-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### describeComponentConfiguration

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeComponentConfiguration(request: Operations.DescribeComponentConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeComponentConfigurationError>`
- **Wire**: `POST /#DescribeComponentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeComponentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeComponentConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeComponentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeComponentConfiguration` | `xAmzTargetDescribeComponentConfigurationSchema` | `src/models/xamz-target-describe-component-configuration.ts` |

### describeComponentConfigurationRecommendation

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeComponentConfigurationRecommendation(request: Operations.DescribeComponentConfigurationRecommendationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeComponentConfigurationRecommendationError>`
- **Wire**: `POST /#DescribeComponentConfigurationRecommendation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeComponentConfigurationRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeComponentConfigurationRecommendationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeComponentConfigurationRecommendation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeComponentConfigurationRecommendation` | `xAmzTargetDescribeComponentConfigurationRecommendationSchema` | `src/models/xamz-target-describe-component-configuration-recommendation.ts` |

### describeConfigurationTemplates

- **Signature**: `describeConfigurationTemplates(request: Operations.DescribeConfigurationTemplatesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeConfigurationTemplatesError>`
- **Wire**: `POST /#DescribeConfigurationTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeConfigurationTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeConfigurationTemplatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigurationTemplates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigurationTemplates` | `xAmzTargetDescribeConfigurationTemplatesSchema` | `src/models/xamz-target-describe-configuration-templates.ts` |

### describeFieldIndexes

- **Signature**: `describeFieldIndexes(request: Operations.DescribeFieldIndexesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeFieldIndexesError>`
- **Wire**: `POST /#DescribeFieldIndexes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeFieldIndexesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeFieldIndexesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFieldIndexes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFieldIndexes` | `xAmzTargetDescribeFieldIndexesSchema` | `src/models/xamz-target-describe-field-indexes.ts` |

### describeImportTaskBatches

- **Signature**: `describeImportTaskBatches(request: Operations.DescribeImportTaskBatchesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeImportTaskBatchesError>`
- **Wire**: `POST /#DescribeImportTaskBatches`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeImportTaskBatchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeImportTaskBatchesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImportTaskBatches` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImportTaskBatches` | `xAmzTargetDescribeImportTaskBatchesSchema` | `src/models/xamz-target-describe-import-task-batches.ts` |

### describeObservation

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeObservation(request: Operations.DescribeObservationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeObservationError>`
- **Wire**: `POST /#DescribeObservation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeObservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeObservationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeObservation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeObservation` | `xAmzTargetDescribeObservationSchema` | `src/models/xamz-target-describe-observation.ts` |

### describeProblemObservations

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeProblemObservations(request: Operations.DescribeProblemObservationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeProblemObservationsError>`
- **Wire**: `POST /#DescribeProblemObservations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeProblemObservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeProblemObservationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeProblemObservations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeProblemObservations` | `xAmzTargetDescribeProblemObservationsSchema` | `src/models/xamz-target-describe-problem-observations.ts` |

### describeRuntimeVersions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeRuntimeVersions(request?: Operations.DescribeRuntimeVersionsRequest, options?: RequestOptions): ApiPromise<DescribeRuntimeVersionsResponse, Operations.DescribeRuntimeVersionsError>`
- **Wire**: `POST /runtime-versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeRuntimeVersionsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DescribeRuntimeVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeRuntimeVersionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RuntimeVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuntimeVersionsRequest` | `runtimeVersionsRequestSchema` | `src/models/runtime-versions-request.ts` |
| `DescribeRuntimeVersionsResponse` | `describeRuntimeVersionsResponseSchema` | `src/models/describe-runtime-versions-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### disassociateKmsKey

- **Signature**: `disassociateKmsKey(request: Operations.DisassociateKmsKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociateKmsKeyError>`
- **Wire**: `POST /#DisassociateKmsKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DisassociateKmsKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateKmsKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateKmsKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateKmsKey` | `xAmzTargetDisassociateKmsKeySchema` | `src/models/xamz-target-disassociate-kms-key.ts` |

### disassociateResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateResource(request: Operations.DisassociateResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateResourceError>`
- **Wire**: `PATCH /group/{GroupIdentifier}/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.DisassociateResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateResourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupIdentifier` | `path` | `GroupIdentifier` | `string` | yes |
| `body` | `body` | — | `GroupDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupDisassociateRequest` | `groupDisassociateRequestSchema` | `src/models/group-disassociate-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### filterLogEvents

- **Signature**: `filterLogEvents(request: Operations.FilterLogEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.FilterLogEventsError>`
- **Wire**: `POST /#FilterLogEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.FilterLogEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.FilterLogEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchOperationsApi` | `xAmzTargetAmazonCloudWatchOperationsApiSchema` | `src/models/xamz-target-amazon-cloud-watch-operations-api.ts` |

### getAppMonitorData

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAppMonitorData(request: Operations.GetAppMonitorDataRequest, options?: RequestOptions): ApiPromise<GetAppMonitorDataResponse, Operations.GetAppMonitorDataError>`
- **Wire**: `POST /appmonitor/{Name}/data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetAppMonitorDataResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetAppMonitorDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAppMonitorDataRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `AppmonitorDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppmonitorDataRequest` | `appmonitorDataRequestSchema` | `src/models/appmonitor-data-request.ts` |
| `GetAppMonitorDataResponse` | `getAppMonitorDataResponseSchema` | `src/models/get-app-monitor-data-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### getCanaryRuns

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCanaryRuns(request: Operations.GetCanaryRunsRequest, options?: RequestOptions): ApiPromise<GetCanaryRunsResponse, Operations.GetCanaryRunsError>`
- **Wire**: `POST /canary/{Name}/runs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCanaryRunsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetCanaryRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCanaryRunsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `CanaryRunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanaryRunsRequest` | `canaryRunsRequestSchema` | `src/models/canary-runs-request.ts` |
| `GetCanaryRunsResponse` | `getCanaryRunsResponseSchema` | `src/models/get-canary-runs-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### getHealthEvent

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getHealthEvent(request: Operations.GetHealthEventRequest, options?: RequestOptions): ApiPromise<GetHealthEventOutput, Operations.GetHealthEventError>`
- **Wire**: `GET /v20210603/Monitors/{MonitorName}/HealthEvents/{EventId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetHealthEventOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetHealthEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetHealthEventRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `eventId` | `path` | `EventId` | `string` | yes |
| `linkedAccountId` | `query` | `LinkedAccountId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetHealthEventOutput` | `getHealthEventOutputSchema` | `src/models/get-health-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getInstrumentationConfiguration

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInstrumentationConfiguration(request?: Operations.GetInstrumentationConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetInstrumentationConfigurationResponse, Operations.GetInstrumentationConfigurationError>`
- **Wire**: `POST /get-instrumentation-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetInstrumentationConfigurationResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetInstrumentationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetInstrumentationConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetInstrumentationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInstrumentationConfigurationRequest` | `getInstrumentationConfigurationRequestSchema` | `src/models/get-instrumentation-configuration-request.ts` |
| `GetInstrumentationConfigurationResponse` | `getInstrumentationConfigurationResponseSchema` | `src/models/get-instrumentation-configuration-response.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getInstrumentationConfigurationStatus

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInstrumentationConfigurationStatus(request?: Operations.GetInstrumentationConfigurationStatusRequestParams, options?: RequestOptions): ApiPromise<GetInstrumentationConfigurationStatusResponse, Operations.GetInstrumentationConfigurationStatusError>`
- **Wire**: `POST /get-instrumentation-configuration-status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetInstrumentationConfigurationStatusResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetInstrumentationConfigurationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetInstrumentationConfigurationStatusRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetInstrumentationConfigurationStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInstrumentationConfigurationStatusRequest` | `getInstrumentationConfigurationStatusRequestSchema` | `src/models/get-instrumentation-configuration-status-request.ts` |
| `GetInstrumentationConfigurationStatusResponse` | `getInstrumentationConfigurationStatusResponseSchema` | `src/models/get-instrumentation-configuration-status-response.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getInternetEvent

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInternetEvent(request: Operations.GetInternetEventRequest, options?: RequestOptions): ApiPromise<GetInternetEventOutput, Operations.GetInternetEventError>`
- **Wire**: `GET /v20210603/InternetEvents/{EventId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInternetEventOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetInternetEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetInternetEventRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `EventId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInternetEventOutput` | `getInternetEventOutputSchema` | `src/models/get-internet-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getLink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLink(request?: Operations.GetLinkRequestParams, options?: RequestOptions): ApiPromise<GetLinkOutput, Operations.GetLinkError>`
- **Wire**: `POST /GetLink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetLinkOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetLinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLinkRequest` | `getLinkRequestSchema` | `src/models/get-link-request.ts` |
| `GetLinkOutput` | `getLinkOutputSchema` | `src/models/get-link-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### getLogEvents

- **Signature**: `getLogEvents(request: Operations.GetLogEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLogEventsError>`
- **Wire**: `POST /#GetLogEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetLogEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLogEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogEvents` | `xAmzTargetGetLogEventsSchema` | `src/models/xamz-target-get-log-events.ts` |

### getLogFields

- **Signature**: `getLogFields(request: Operations.GetLogFieldsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLogFieldsError>`
- **Wire**: `POST /#GetLogFields`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetLogFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLogFieldsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogFields` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogFields` | `xAmzTargetGetLogFieldsSchema` | `src/models/xamz-target-get-log-fields.ts` |

### getLogGroupFields

- **Signature**: `getLogGroupFields(request: Operations.GetLogGroupFieldsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLogGroupFieldsError>`
- **Wire**: `POST /#GetLogGroupFields`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetLogGroupFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLogGroupFieldsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogGroupFields` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogGroupFields` | `xAmzTargetGetLogGroupFieldsSchema` | `src/models/xamz-target-get-log-group-fields.ts` |

### getLogObject

- **Signature**: `getLogObject(request: Operations.GetLogObjectRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLogObjectError>`
- **Wire**: `POST /#GetLogObject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetLogObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLogObjectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogObject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogObject` | `xAmzTargetGetLogObjectSchema` | `src/models/xamz-target-get-log-object.ts` |

### getLogRecord

- **Signature**: `getLogRecord(request: Operations.GetLogRecordRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLogRecordError>`
- **Wire**: `POST /#GetLogRecord`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetLogRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLogRecordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogRecord` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogRecord` | `xAmzTargetGetLogRecordSchema` | `src/models/xamz-target-get-log-record.ts` |

### getQueryResults

- **Signature**: `getQueryResults(request: Operations.GetQueryResultsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetQueryResultsError>`
- **Wire**: `POST /#GetQueryResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryResultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryResults` | `xAmzTargetGetQueryResultsSchema` | `src/models/xamz-target-get-query-results.ts` |

### getQueryResultsAmazonCloudWatchOperationsApi

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getQueryResultsAmazonCloudWatchOperationsApi(request: Operations.GetQueryResultsAmazonCloudWatchOperationsApiRequest, options?: RequestOptions): ApiPromise<GetQueryResultsOutput, Operations.GetQueryResultsAmazonCloudWatchOperationsApiError>`
- **Wire**: `GET /v20210603/Monitors/{MonitorName}/Queries/{QueryId}/Results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQueryResultsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetQueryResultsAmazonCloudWatchOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryResultsAmazonCloudWatchOperationsApiRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `queryId` | `path` | `QueryId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQueryResultsOutput` | `getQueryResultsOutputSchema` | `src/models/get-query-results-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getQueryStatus

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getQueryStatus(request: Operations.GetQueryStatusRequest, options?: RequestOptions): ApiPromise<GetQueryStatusOutput, Operations.GetQueryStatusError>`
- **Wire**: `GET /v20210603/Monitors/{MonitorName}/Queries/{QueryId}/Status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQueryStatusOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetQueryStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryStatusRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `queryId` | `path` | `QueryId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQueryStatusOutput` | `getQueryStatusOutputSchema` | `src/models/get-query-status-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getScheduledQueryHistory

- **Signature**: `getScheduledQueryHistory(request: Operations.GetScheduledQueryHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetScheduledQueryHistoryError>`
- **Wire**: `POST /#GetScheduledQueryHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetScheduledQueryHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetScheduledQueryHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetScheduledQueryHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetScheduledQueryHistory` | `xAmzTargetGetScheduledQueryHistorySchema` | `src/models/xamz-target-get-scheduled-query-history.ts` |

### getService

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getService(request: Operations.GetServiceRequest, options?: RequestOptions): ApiPromise<GetServiceOutput, Operations.GetServiceError>`
- **Wire**: `POST /service`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetServiceOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetServiceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | `StartTime` | `string` | yes |
| `endTime` | `query` | `EndTime` | `string` | yes |
| `body` | `body` | — | `ServiceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceRequest` | `serviceRequestSchema` | `src/models/service-request.ts` |
| `GetServiceOutput` | `getServiceOutputSchema` | `src/models/get-service-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSink(request?: Operations.GetSinkRequestParams, options?: RequestOptions): ApiPromise<GetSinkOutput, Operations.GetSinkError>`
- **Wire**: `POST /GetSink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetSinkOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetSinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetSinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSinkRequest` | `getSinkRequestSchema` | `src/models/get-sink-request.ts` |
| `GetSinkOutput` | `getSinkOutputSchema` | `src/models/get-sink-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### getSinkPolicy

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSinkPolicy(request?: Operations.GetSinkPolicyRequestParams, options?: RequestOptions): ApiPromise<GetSinkPolicyOutput, Operations.GetSinkPolicyError>`
- **Wire**: `POST /GetSinkPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetSinkPolicyOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetSinkPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSinkPolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetSinkPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSinkPolicyRequest` | `getSinkPolicyRequestSchema` | `src/models/get-sink-policy-request.ts` |
| `GetSinkPolicyOutput` | `getSinkPolicyOutputSchema` | `src/models/get-sink-policy-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### getStorageTierPolicy

- **Signature**: `getStorageTierPolicy(request: Operations.GetStorageTierPolicyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetStorageTierPolicyError>`
- **Wire**: `POST /#GetStorageTierPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.GetStorageTierPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetStorageTierPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetStorageTierPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetStorageTierPolicy` | `xAmzTargetGetStorageTierPolicySchema` | `src/models/xamz-target-get-storage-tier-policy.ts` |

### listAggregateLogGroupSummaries

- **Signature**: `listAggregateLogGroupSummaries(request: Operations.ListAggregateLogGroupSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAggregateLogGroupSummariesError>`
- **Wire**: `POST /#ListAggregateLogGroupSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListAggregateLogGroupSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAggregateLogGroupSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAggregateLogGroupSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAggregateLogGroupSummaries` | `xAmzTargetListAggregateLogGroupSummariesSchema` | `src/models/xamz-target-list-aggregate-log-group-summaries.ts` |

### listAnomalies

- **Signature**: `listAnomalies(request: Operations.ListAnomaliesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAnomaliesError>`
- **Wire**: `POST /#ListAnomalies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListAnomaliesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAnomaliesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAnomalies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAnomalies` | `xAmzTargetListAnomaliesSchema` | `src/models/xamz-target-list-anomalies.ts` |

### listAppMonitors2

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAppMonitors2(request?: Operations.ListAppMonitors2Request, options?: RequestOptions): ApiPromise<ListAppMonitorsResponse, Operations.ListAppMonitors2Error>`
- **Wire**: `POST /appmonitors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAppMonitorsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListAppMonitors2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAppMonitors2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAppMonitorsResponse` | `listAppMonitorsResponseSchema` | `src/models/list-app-monitors-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### listAssociatedGroups2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAssociatedGroups2(request: Operations.ListAssociatedGroups2Request, options?: RequestOptions): ApiPromise<ListAssociatedGroupsResponse, Operations.ListAssociatedGroups2Error>`
- **Wire**: `POST /resource/{ResourceArn}/groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAssociatedGroupsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListAssociatedGroups2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssociatedGroups2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `ResourceGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceGroupsRequest` | `resourceGroupsRequestSchema` | `src/models/resource-groups-request.ts` |
| `ListAssociatedGroupsResponse` | `listAssociatedGroupsResponseSchema` | `src/models/list-associated-groups-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### listAttachedLinks

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAttachedLinks(request?: Operations.ListAttachedLinksRequestParams, options?: RequestOptions): ApiPromise<ListAttachedLinksOutput, Operations.ListAttachedLinksError>`
- **Wire**: `POST /ListAttachedLinks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAttachedLinksOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListAttachedLinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachedLinksRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListAttachedLinksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAttachedLinksRequest` | `listAttachedLinksRequestSchema` | `src/models/list-attached-links-request.ts` |
| `ListAttachedLinksOutput` | `listAttachedLinksOutputSchema` | `src/models/list-attached-links-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### listAuditFindings

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAuditFindings(request: Operations.ListAuditFindingsRequest, options?: RequestOptions): ApiPromise<ListAuditFindingsOutput, Operations.ListAuditFindingsError>`
- **Wire**: `POST /auditFindings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAuditFindingsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListAuditFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAuditFindingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | `StartTime` | `string` | yes |
| `endTime` | `query` | `EndTime` | `string` | yes |
| `body` | `body` | — | `AuditFindingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditFindingsRequest` | `auditFindingsRequestSchema` | `src/models/audit-findings-request.ts` |
| `ListAuditFindingsOutput` | `listAuditFindingsOutputSchema` | `src/models/list-audit-findings-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConfigurationHistory

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConfigurationHistory(request: Operations.ListConfigurationHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListConfigurationHistoryError>`
- **Wire**: `POST /#ListConfigurationHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListConfigurationHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListConfigurationHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListConfigurationHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListConfigurationHistory` | `xAmzTargetListConfigurationHistorySchema` | `src/models/xamz-target-list-configuration-history.ts` |

### listEntityEvents

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEntityEvents(request?: Operations.ListEntityEventsRequest, options?: RequestOptions): ApiPromise<ListEntityEventsOutput, Operations.ListEntityEventsError>`
- **Wire**: `POST /events`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEntityEventsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListEntityEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEntityEventsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `body` | `body` | — | `EventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventsRequest` | `eventsRequestSchema` | `src/models/events-request.ts` |
| `ListEntityEventsOutput` | `listEntityEventsOutputSchema` | `src/models/list-entity-events-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listGroupResources

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroupResources(request: Operations.ListGroupResourcesRequest, options?: RequestOptions): ApiPromise<ListGroupResourcesResponse, Operations.ListGroupResourcesError>`
- **Wire**: `POST /group/{GroupIdentifier}/resources`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupResourcesResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListGroupResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGroupResourcesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupIdentifier` | `path` | `GroupIdentifier` | `string` | yes |
| `body` | `body` | — | `GroupResourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupResourcesRequest` | `groupResourcesRequestSchema` | `src/models/group-resources-request.ts` |
| `ListGroupResourcesResponse` | `listGroupResourcesResponseSchema` | `src/models/list-group-resources-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### listGroupingAttributeDefinitions

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroupingAttributeDefinitions(request?: Operations.ListGroupingAttributeDefinitionsRequest, options?: RequestOptions): ApiPromise<ListGroupingAttributeDefinitionsOutput, Operations.ListGroupingAttributeDefinitionsError>`
- **Wire**: `POST /grouping-attribute-definitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupingAttributeDefinitionsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListGroupingAttributeDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsAccessDeniedException"` [403] `ApplicationSignalsAccessDeniedException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGroupingAttributeDefinitionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `awsAccountId` | `query` | `AwsAccountId` | `string` | no |
| `includeLinkedAccounts` | `query` | `IncludeLinkedAccounts` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGroupingAttributeDefinitionsOutput` | `listGroupingAttributeDefinitionsOutputSchema` | `src/models/list-grouping-attribute-definitions-output.ts` |
| `ApplicationSignalsAccessDeniedException` | `applicationSignalsAccessDeniedExceptionSchema` | `src/models/application-signals-access-denied-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listGroups2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroups2(request?: Operations.ListGroups2Request, options?: RequestOptions): ApiPromise<ListGroupsResponse, Operations.ListGroups2Error>`
- **Wire**: `POST /groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListGroups2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGroups2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsRequest` | `groupsRequestSchema` | `src/models/groups-request.ts` |
| `ListGroupsResponse` | `listGroupsResponseSchema` | `src/models/list-groups-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### listHealthEvents

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listHealthEvents(request: Operations.ListHealthEventsRequest, options?: RequestOptions): ApiPromise<ListHealthEventsOutput, Operations.ListHealthEventsError>`
- **Wire**: `GET /v20210603/Monitors/{MonitorName}/HealthEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListHealthEventsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListHealthEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListHealthEventsRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `startTime` | `query` | `StartTime` | `string` | no |
| `endTime` | `query` | `EndTime` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `eventStatus` | `query` | `EventStatus` | `string` | no |
| `linkedAccountId` | `query` | `LinkedAccountId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListHealthEventsOutput` | `listHealthEventsOutputSchema` | `src/models/list-health-events-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listInstrumentationConfigurations

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInstrumentationConfigurations(request?: Operations.ListInstrumentationConfigurationsRequestParams, options?: RequestOptions): ApiPromise<InstrumentationConfigurationsPage, Operations.ListInstrumentationConfigurationsError>`
- **Wire**: `POST /list-instrumentation-configurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InstrumentationConfigurationsPage`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListInstrumentationConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInstrumentationConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListInstrumentationConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInstrumentationConfigurationsRequest` | `listInstrumentationConfigurationsRequestSchema` | `src/models/list-instrumentation-configurations-request.ts` |
| `InstrumentationConfigurationsPage` | `instrumentationConfigurationsPageSchema` | `src/models/instrumentation-configurations-page.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listInternetEvents

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInternetEvents(request?: Operations.ListInternetEventsRequest, options?: RequestOptions): ApiPromise<ListInternetEventsOutput, Operations.ListInternetEventsError>`
- **Wire**: `GET /v20210603/InternetEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInternetEventsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListInternetEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInternetEventsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `internetEventMaxResults` | `query` | `InternetEventMaxResults` | `number` | no |
| `startTime` | `query` | `StartTime` | `string` | no |
| `endTime` | `query` | `EndTime` | `string` | no |
| `eventStatus` | `query` | `EventStatus` | `string` | no |
| `eventType` | `query` | `EventType` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInternetEventsOutput` | `listInternetEventsOutputSchema` | `src/models/list-internet-events-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLinks

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLinks(request?: Operations.ListLinksRequestParams, options?: RequestOptions): ApiPromise<ListLinksOutput, Operations.ListLinksError>`
- **Wire**: `POST /ListLinks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLinksOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListLinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLinksRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLinksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLinksRequest` | `listLinksRequestSchema` | `src/models/list-links-request.ts` |
| `ListLinksOutput` | `listLinksOutputSchema` | `src/models/list-links-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### listLogPatternSets

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLogPatternSets(request: Operations.ListLogPatternSetsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListLogPatternSetsError>`
- **Wire**: `POST /#ListLogPatternSets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListLogPatternSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLogPatternSetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLogPatternSets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLogPatternSets` | `xAmzTargetListLogPatternSetsSchema` | `src/models/xamz-target-list-log-pattern-sets.ts` |

### listServiceDependencies

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceDependencies(request: Operations.ListServiceDependenciesRequest, options?: RequestOptions): ApiPromise<ListServiceDependenciesOutput, Operations.ListServiceDependenciesError>`
- **Wire**: `POST /service-dependencies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListServiceDependenciesOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServiceDependenciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServiceDependenciesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | `StartTime` | `string` | yes |
| `endTime` | `query` | `EndTime` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `body` | `body` | — | `ServiceDependenciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceDependenciesRequest` | `serviceDependenciesRequestSchema` | `src/models/service-dependencies-request.ts` |
| `ListServiceDependenciesOutput` | `listServiceDependenciesOutputSchema` | `src/models/list-service-dependencies-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServiceDependents

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceDependents(request: Operations.ListServiceDependentsRequest, options?: RequestOptions): ApiPromise<ListServiceDependentsOutput, Operations.ListServiceDependentsError>`
- **Wire**: `POST /service-dependents`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListServiceDependentsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServiceDependentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServiceDependentsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | `StartTime` | `string` | yes |
| `endTime` | `query` | `EndTime` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `body` | `body` | — | `ServiceDependentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceDependentsRequest` | `serviceDependentsRequestSchema` | `src/models/service-dependents-request.ts` |
| `ListServiceDependentsOutput` | `listServiceDependentsOutputSchema` | `src/models/list-service-dependents-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServiceLevelObjectiveExclusionWindows

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceLevelObjectiveExclusionWindows(request: Operations.ListServiceLevelObjectiveExclusionWindowsRequest, options?: RequestOptions): ApiPromise<ListServiceLevelObjectiveExclusionWindowsOutput, Operations.ListServiceLevelObjectiveExclusionWindowsError>`
- **Wire**: `GET /slo/{Id}/exclusion-windows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListServiceLevelObjectiveExclusionWindowsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServiceLevelObjectiveExclusionWindowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServiceLevelObjectiveExclusionWindowsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListServiceLevelObjectiveExclusionWindowsOutput` | `listServiceLevelObjectiveExclusionWindowsOutputSchema` | `src/models/list-service-level-objective-exclusion-windows-output.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServiceLevelObjectives

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceLevelObjectives(request?: Operations.ListServiceLevelObjectivesRequest, options?: RequestOptions): ApiPromise<ListServiceLevelObjectivesOutput, Operations.ListServiceLevelObjectivesError>`
- **Wire**: `POST /slos`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListServiceLevelObjectivesOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServiceLevelObjectivesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServiceLevelObjectivesRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `operationName` | `query` | `OperationName` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `includeLinkedAccounts` | `query` | `IncludeLinkedAccounts` | `boolean` | no |
| `sloOwnerAwsAccountId` | `query` | `SloOwnerAwsAccountId` | `string` | no |
| `body` | `body` | — | `SlosRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SlosRequest` | `slosRequestSchema` | `src/models/slos-request.ts` |
| `ListServiceLevelObjectivesOutput` | `listServiceLevelObjectivesOutputSchema` | `src/models/list-service-level-objectives-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServiceOperations

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceOperations(request: Operations.ListServiceOperationsRequest, options?: RequestOptions): ApiPromise<ListServiceOperationsOutput, Operations.ListServiceOperationsError>`
- **Wire**: `POST /service-operations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListServiceOperationsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServiceOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServiceOperationsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | `StartTime` | `string` | yes |
| `endTime` | `query` | `EndTime` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `body` | `body` | — | `ServiceOperationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceOperationsRequest` | `serviceOperationsRequestSchema` | `src/models/service-operations-request.ts` |
| `ListServiceOperationsOutput` | `listServiceOperationsOutputSchema` | `src/models/list-service-operations-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServiceStates

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceStates(request?: Operations.ListServiceStatesRequest, options?: RequestOptions): ApiPromise<ListServiceStatesOutput, Operations.ListServiceStatesError>`
- **Wire**: `POST /service/states`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListServiceStatesOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServiceStatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServiceStatesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ServiceStatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceStatesRequest` | `serviceStatesRequestSchema` | `src/models/service-states-request.ts` |
| `ListServiceStatesOutput` | `listServiceStatesOutputSchema` | `src/models/list-service-states-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServices

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServices(request: Operations.ListServicesRequest, options?: RequestOptions): ApiPromise<ListServicesOutput, Operations.ListServicesError>`
- **Wire**: `GET /services`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListServicesOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServicesRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | `StartTime` | `string` | yes |
| `endTime` | `query` | `EndTime` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `includeLinkedAccounts` | `query` | `IncludeLinkedAccounts` | `boolean` | no |
| `awsAccountId` | `query` | `AwsAccountId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListServicesOutput` | `listServicesOutputSchema` | `src/models/list-services-output.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSinks

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSinks(request?: Operations.ListSinksRequestParams, options?: RequestOptions): ApiPromise<ListSinksOutput, Operations.ListSinksError>`
- **Wire**: `POST /ListSinks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSinksOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListSinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSinksRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListSinksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSinksRequest` | `listSinksRequestSchema` | `src/models/list-sinks-request.ts` |
| `ListSinksOutput` | `listSinksOutputSchema` | `src/models/list-sinks-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### listTagsLogGroup

- **Signature**: `listTagsLogGroup(request: Operations.ListTagsLogGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsLogGroupError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#ListTagsLogGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ListTagsLogGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsLogGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsLogGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsLogGroup` | `xAmzTargetListTagsLogGroupSchema` | `src/models/xamz-target-list-tags-log-group.ts` |

### putBearerTokenAuthentication

- **Signature**: `putBearerTokenAuthentication(request: Operations.PutBearerTokenAuthenticationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutBearerTokenAuthenticationError>`
- **Wire**: `POST /#PutBearerTokenAuthentication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutBearerTokenAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutBearerTokenAuthenticationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutBearerTokenAuthentication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutBearerTokenAuthentication` | `xAmzTargetPutBearerTokenAuthenticationSchema` | `src/models/xamz-target-put-bearer-token-authentication.ts` |

### putDestinationPolicy

- **Signature**: `putDestinationPolicy(request: Operations.PutDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutDestinationPolicyError>`
- **Wire**: `POST /#PutDestinationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutDestinationPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutDestinationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDestinationPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDestinationPolicy` | `xAmzTargetPutDestinationPolicySchema` | `src/models/xamz-target-put-destination-policy.ts` |

### putGroupingConfiguration

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putGroupingConfiguration(request?: Operations.PutGroupingConfigurationRequest, options?: RequestOptions): ApiPromise<PutGroupingConfigurationOutput, Operations.PutGroupingConfigurationError>`
- **Wire**: `PUT /grouping-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutGroupingConfigurationOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutGroupingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsAccessDeniedException"` [403] `ApplicationSignalsAccessDeniedException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutGroupingConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupingConfigurationRequest` | `groupingConfigurationRequestSchema` | `src/models/grouping-configuration-request.ts` |
| `PutGroupingConfigurationOutput` | `putGroupingConfigurationOutputSchema` | `src/models/put-grouping-configuration-output.ts` |
| `ApplicationSignalsAccessDeniedException` | `applicationSignalsAccessDeniedExceptionSchema` | `src/models/application-signals-access-denied-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putLogEvents

- **Signature**: `putLogEvents(request: Operations.PutLogEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutLogEventsError>`
- **Wire**: `POST /#PutLogEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutLogEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutLogEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutLogEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutLogEvents` | `xAmzTargetPutLogEventsSchema` | `src/models/xamz-target-put-log-events.ts` |

### putLogGroupDeletionProtection

- **Signature**: `putLogGroupDeletionProtection(request: Operations.PutLogGroupDeletionProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutLogGroupDeletionProtectionError>`
- **Wire**: `POST /#PutLogGroupDeletionProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutLogGroupDeletionProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutLogGroupDeletionProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutLogGroupDeletionProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutLogGroupDeletionProtection` | `xAmzTargetPutLogGroupDeletionProtectionSchema` | `src/models/xamz-target-put-log-group-deletion-protection.ts` |

### putRetentionPolicy

- **Signature**: `putRetentionPolicy(request: Operations.PutRetentionPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutRetentionPolicyError>`
- **Wire**: `POST /#PutRetentionPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutRetentionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutRetentionPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRetentionPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRetentionPolicy` | `xAmzTargetPutRetentionPolicySchema` | `src/models/xamz-target-put-retention-policy.ts` |

### putRumEvents2

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putRumEvents2(request: Operations.PutRumEvents2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.PutRumEvents2Error>`
- **Wire**: `POST /appmonitors/{Id}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutRumEvents2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutRumEvents2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `AppmonitorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppmonitorsRequest` | `appmonitorsRequestSchema` | `src/models/appmonitors-request.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### putSinkPolicy

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putSinkPolicy(request?: Operations.PutSinkPolicyRequestParams, options?: RequestOptions): ApiPromise<PutSinkPolicyOutput, Operations.PutSinkPolicyError>`
- **Wire**: `POST /PutSinkPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutSinkPolicyOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutSinkPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutSinkPolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutSinkPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutSinkPolicyRequest` | `putSinkPolicyRequestSchema` | `src/models/put-sink-policy-request.ts` |
| `PutSinkPolicyOutput` | `putSinkPolicyOutputSchema` | `src/models/put-sink-policy-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

### putStorageTierPolicy

- **Signature**: `putStorageTierPolicy(request: Operations.PutStorageTierPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutStorageTierPolicyError>`
- **Wire**: `POST /#PutStorageTierPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.PutStorageTierPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutStorageTierPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutStorageTierPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutStorageTierPolicy` | `xAmzTargetPutStorageTierPolicySchema` | `src/models/xamz-target-put-storage-tier-policy.ts` |

### reportInstrumentationConfigurationStatus

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `reportInstrumentationConfigurationStatus(request?: Operations.ReportInstrumentationConfigurationStatusRequestParams, options?: RequestOptions): ApiPromise<ReportInstrumentationConfigurationStatusResponse, Operations.ReportInstrumentationConfigurationStatusError>`
- **Wire**: `POST /report-instrumentation-configuration-status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReportInstrumentationConfigurationStatusResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.ReportInstrumentationConfigurationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReportInstrumentationConfigurationStatusRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReportInstrumentationConfigurationStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportInstrumentationConfigurationStatusRequest` | `reportInstrumentationConfigurationStatusRequestSchema` | `src/models/report-instrumentation-configuration-status-request.ts` |
| `ReportInstrumentationConfigurationStatusResponse` | `reportInstrumentationConfigurationStatusResponseSchema` | `src/models/report-instrumentation-configuration-status-response.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startCanary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startCanary(request: Operations.StartCanaryRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StartCanaryError>`
- **Wire**: `POST /canary/{Name}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StartCanaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartCanaryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### startCanaryDryRun

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startCanaryDryRun(request: Operations.StartCanaryDryRunRequest, options?: RequestOptions): ApiPromise<StartCanaryDryRunResponse, Operations.StartCanaryDryRunError>`
- **Wire**: `POST /canary/{Name}/dry-run/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartCanaryDryRunResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StartCanaryDryRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsAccessDeniedException"` [403] `SyntheticsAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartCanaryDryRunRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `CanaryDryRunStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanaryDryRunStartRequest` | `canaryDryRunStartRequestSchema` | `src/models/canary-dry-run-start-request.ts` |
| `StartCanaryDryRunResponse` | `startCanaryDryRunResponseSchema` | `src/models/start-canary-dry-run-response.ts` |
| `SyntheticsAccessDeniedException` | `syntheticsAccessDeniedExceptionSchema` | `src/models/synthetics-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### startDiscovery

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startDiscovery(options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StartDiscoveryError>`
- **Wire**: `POST /start-discovery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StartDiscoveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsAccessDeniedException"` [403] `ApplicationSignalsAccessDeniedException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationSignalsAccessDeniedException` | `applicationSignalsAccessDeniedExceptionSchema` | `src/models/application-signals-access-denied-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startLiveTail

- **Signature**: `startLiveTail(request: Operations.StartLiveTailRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartLiveTailError>`
- **Wire**: `POST /#StartLiveTail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StartLiveTailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartLiveTailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartLiveTail` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartLiveTail` | `xAmzTargetStartLiveTailSchema` | `src/models/xamz-target-start-live-tail.ts` |

### startQuery

- **Signature**: `startQuery(request: Operations.StartQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartQueryError>`
- **Wire**: `POST /#StartQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StartQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartQuery` | `xAmzTargetStartQuerySchema` | `src/models/xamz-target-start-query.ts` |

### startQueryAmazonCloudWatchOperationsApi

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startQueryAmazonCloudWatchOperationsApi(request: Operations.StartQueryAmazonCloudWatchOperationsApiRequest, options?: RequestOptions): ApiPromise<StartQueryOutput, Operations.StartQueryAmazonCloudWatchOperationsApiError>`
- **Wire**: `POST /v20210603/Monitors/{MonitorName}/Queries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartQueryOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StartQueryAmazonCloudWatchOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartQueryAmazonCloudWatchOperationsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `body` | `body` | — | `V20210603MonitorsQueriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V20210603MonitorsQueriesRequest` | `v20210603MonitorsQueriesRequestSchema` | `src/models/v20210603-monitors-queries-request.ts` |
| `StartQueryOutput` | `startQueryOutputSchema` | `src/models/start-query-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopCanary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopCanary(request: Operations.StopCanaryRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopCanaryError>`
- **Wire**: `POST /canary/{Name}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StopCanaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopCanaryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### stopQuery

- **Signature**: `stopQuery(request: Operations.StopQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StopQueryError>`
- **Wire**: `POST /#StopQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StopQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopQuery` | `xAmzTargetStopQuerySchema` | `src/models/xamz-target-stop-query.ts` |

### stopQueryAmazonCloudWatchOperationsApi

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopQueryAmazonCloudWatchOperationsApi(request: Operations.StopQueryAmazonCloudWatchOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopQueryAmazonCloudWatchOperationsApiError>`
- **Wire**: `DELETE /v20210603/Monitors/{MonitorName}/Queries/{QueryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.StopQueryAmazonCloudWatchOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopQueryAmazonCloudWatchOperationsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `queryId` | `path` | `QueryId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAnomaly

- **Signature**: `updateAnomaly(request: Operations.UpdateAnomalyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateAnomalyError>`
- **Wire**: `POST /#UpdateAnomaly`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.UpdateAnomalyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAnomalyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAnomaly` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAnomaly` | `xAmzTargetUpdateAnomalySchema` | `src/models/xamz-target-update-anomaly.ts` |

### updateComponentConfiguration

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateComponentConfiguration(request: Operations.UpdateComponentConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateComponentConfigurationError>`
- **Wire**: `POST /#UpdateComponentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.UpdateComponentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateComponentConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateComponentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateComponentConfiguration` | `xAmzTargetUpdateComponentConfigurationSchema` | `src/models/xamz-target-update-component-configuration.ts` |

### updateDeliveryConfiguration

- **Signature**: `updateDeliveryConfiguration(request: Operations.UpdateDeliveryConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateDeliveryConfigurationError>`
- **Wire**: `POST /#UpdateDeliveryConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.UpdateDeliveryConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateDeliveryConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDeliveryConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDeliveryConfiguration` | `xAmzTargetUpdateDeliveryConfigurationSchema` | `src/models/xamz-target-update-delivery-configuration.ts` |

### updateLink

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateLink(request?: Operations.UpdateLinkRequestParams, options?: RequestOptions): ApiPromise<UpdateLinkOutput, Operations.UpdateLinkError>`
- **Wire**: `POST /UpdateLink`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateLinkOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Operations.UpdateLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oamInternalServiceFault"` [500] `OamInternalServiceFault` · `"oamInvalidParameterException"` [400] `OamInvalidParameterException` · `"oamResourceNotFoundException"` [404] `OamResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateLinkRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateLinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateLinkRequest` | `updateLinkRequestSchema` | `src/models/update-link-request.ts` |
| `UpdateLinkOutput` | `updateLinkOutputSchema` | `src/models/update-link-output.ts` |
| `OamInternalServiceFault` | `oamInternalServiceFaultSchema` | `src/models/oam-internal-service-fault.ts` |
| `OamInvalidParameterException` | `oamInvalidParameterExceptionSchema` | `src/models/oam-invalid-parameter-exception.ts` |
| `OamResourceNotFoundException` | `oamResourceNotFoundExceptionSchema` | `src/models/oam-resource-not-found-exception.ts` |

