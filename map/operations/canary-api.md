<!-- Generated file — do not edit; regenerated with the SDK. -->

# CanaryApi — operations

Accessor: `client.canaryApi` · Source: `src/resources/canary-api.ts` · 6 operations · Request and error types: namespace `CanaryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCanary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCanary(request?: CanaryApi.CreateCanaryRequest, options?: RequestOptions): ApiPromise<CreateCanaryResponse, CanaryApi.CreateCanaryError>`
- **Wire**: `POST /canary`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCanaryResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `CanaryApi.CreateCanaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"requestEntityTooLargeException"` [413] `RequestEntityTooLargeException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CanaryApi.CreateCanaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CanaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanaryRequest` | `canaryRequestSchema` | `src/models/canary-request.ts` |
| `CreateCanaryResponse` | `createCanaryResponseSchema` | `src/models/create-canary-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `RequestEntityTooLargeException` | `requestEntityTooLargeExceptionSchema` | `src/models/request-entity-too-large-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### deleteCanary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCanary(request: CanaryApi.DeleteCanaryRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CanaryApi.DeleteCanaryError>`
- **Wire**: `DELETE /canary/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `CanaryApi.DeleteCanaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CanaryApi.DeleteCanaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `deleteLambda` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### describeCanaries

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeCanaries(request?: CanaryApi.DescribeCanariesRequest, options?: RequestOptions): ApiPromise<DescribeCanariesResponse, CanaryApi.DescribeCanariesError>`
- **Wire**: `POST /canaries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeCanariesResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `CanaryApi.DescribeCanariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CanaryApi.DescribeCanariesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CanariesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanariesRequest` | `canariesRequestSchema` | `src/models/canaries-request.ts` |
| `DescribeCanariesResponse` | `describeCanariesResponseSchema` | `src/models/describe-canaries-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### describeCanariesLastRun

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeCanariesLastRun(request?: CanaryApi.DescribeCanariesLastRunRequest, options?: RequestOptions): ApiPromise<DescribeCanariesLastRunResponse, CanaryApi.DescribeCanariesLastRunError>`
- **Wire**: `POST /canaries/last-run`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeCanariesLastRunResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `CanaryApi.DescribeCanariesLastRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CanaryApi.DescribeCanariesLastRunRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CanariesLastRunRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanariesLastRunRequest` | `canariesLastRunRequestSchema` | `src/models/canaries-last-run-request.ts` |
| `DescribeCanariesLastRunResponse` | `describeCanariesLastRunResponseSchema` | `src/models/describe-canaries-last-run-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### getCanary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCanary(request: CanaryApi.GetCanaryRequest, options?: RequestOptions): ApiPromise<GetCanaryResponse, CanaryApi.GetCanaryError>`
- **Wire**: `GET /canary/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCanaryResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `CanaryApi.GetCanaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CanaryApi.GetCanaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `dryRunId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCanaryResponse` | `getCanaryResponseSchema` | `src/models/get-canary-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### updateCanary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCanary(request: CanaryApi.UpdateCanaryRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CanaryApi.UpdateCanaryError>`
- **Wire**: `PATCH /canary/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `CanaryApi.UpdateCanaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsAccessDeniedException"` [403] `SyntheticsAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"requestEntityTooLargeException"` [413] `RequestEntityTooLargeException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CanaryApi.UpdateCanaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `CanaryRequestUpdateCanary` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CanaryRequestUpdateCanary` | `canaryRequestUpdateCanarySchema` | `src/models/canary-request-update-canary.ts` |
| `SyntheticsAccessDeniedException` | `syntheticsAccessDeniedExceptionSchema` | `src/models/synthetics-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `RequestEntityTooLargeException` | `requestEntityTooLargeExceptionSchema` | `src/models/request-entity-too-large-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

