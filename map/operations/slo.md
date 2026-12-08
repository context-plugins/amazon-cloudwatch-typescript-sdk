<!-- Generated file — do not edit; regenerated with the SDK. -->

# Slo — operations

Accessor: `client.slo` · Source: `src/resources/slo.ts` · 5 operations · Request and error types: namespace `Slo`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createServiceLevelObjective

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createServiceLevelObjective(request?: Slo.CreateServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise<CreateServiceLevelObjectiveOutput, Slo.CreateServiceLevelObjectiveError>`
- **Wire**: `POST /slo`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateServiceLevelObjectiveOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Slo.CreateServiceLevelObjectiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsAccessDeniedException"` [403] `ApplicationSignalsAccessDeniedException` · `"applicationSignalsConflictException"` [409] `ApplicationSignalsConflictException` · `"applicationSignalsServiceQuotaExceededException"` [402] `ApplicationSignalsServiceQuotaExceededException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Slo.CreateServiceLevelObjectiveRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SloRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SloRequest` | `sloRequestSchema` | `src/models/slo-request.ts` |
| `CreateServiceLevelObjectiveOutput` | `createServiceLevelObjectiveOutputSchema` | `src/models/create-service-level-objective-output.ts` |
| `ApplicationSignalsAccessDeniedException` | `applicationSignalsAccessDeniedExceptionSchema` | `src/models/application-signals-access-denied-exception.ts` |
| `ApplicationSignalsConflictException` | `applicationSignalsConflictExceptionSchema` | `src/models/application-signals-conflict-exception.ts` |
| `ApplicationSignalsServiceQuotaExceededException` | `applicationSignalsServiceQuotaExceededExceptionSchema` | `src/models/application-signals-service-quota-exceeded-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteServiceLevelObjective

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteServiceLevelObjective(request: Slo.DeleteServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Slo.DeleteServiceLevelObjectiveError>`
- **Wire**: `DELETE /slo/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Slo.DeleteServiceLevelObjectiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Slo.DeleteServiceLevelObjectiveRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getServiceLevelObjective

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getServiceLevelObjective(request: Slo.GetServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise<GetServiceLevelObjectiveOutput, Slo.GetServiceLevelObjectiveError>`
- **Wire**: `GET /slo/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetServiceLevelObjectiveOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Slo.GetServiceLevelObjectiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Slo.GetServiceLevelObjectiveRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetServiceLevelObjectiveOutput` | `getServiceLevelObjectiveOutputSchema` | `src/models/get-service-level-objective-output.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listServiceLevelObjectives2

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listServiceLevelObjectives2(request?: Slo.ListServiceLevelObjectives2Request, options?: RequestOptions): ApiPromise<ListServiceLevelObjectivesOutput, Slo.ListServiceLevelObjectives2Error>`
- **Wire**: `POST /slos`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListServiceLevelObjectivesOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Slo.ListServiceLevelObjectives2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Slo.ListServiceLevelObjectives2Request` (6):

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

### updateServiceLevelObjective

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateServiceLevelObjective(request: Slo.UpdateServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise<UpdateServiceLevelObjectiveOutput, Slo.UpdateServiceLevelObjectiveError>`
- **Wire**: `PATCH /slo/{Id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateServiceLevelObjectiveOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Slo.UpdateServiceLevelObjectiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"applicationSignalsResourceNotFoundException"` [404] `ApplicationSignalsResourceNotFoundException` · `"applicationSignalsThrottlingException"` [429] `ApplicationSignalsThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Slo.UpdateServiceLevelObjectiveRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `SloRequestUpdateServiceLevelObjective` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SloRequestUpdateServiceLevelObjective` | `sloRequestUpdateServiceLevelObjectiveSchema` | `src/models/slo-request-update-service-level-objective.ts` |
| `UpdateServiceLevelObjectiveOutput` | `updateServiceLevelObjectiveOutputSchema` | `src/models/update-service-level-objective-output.ts` |
| `ApplicationSignalsResourceNotFoundException` | `applicationSignalsResourceNotFoundExceptionSchema` | `src/models/application-signals-resource-not-found-exception.ts` |
| `ApplicationSignalsThrottlingException` | `applicationSignalsThrottlingExceptionSchema` | `src/models/application-signals-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

