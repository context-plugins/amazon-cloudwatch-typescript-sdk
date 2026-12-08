<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolicyApi — operations

Accessor: `client.policyApi` · Source: `src/resources/policy-api.ts` · 3 operations · Request and error types: namespace `PolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteResourcePolicy

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteResourcePolicy(request: PolicyApi.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<DeleteResourcePolicyResponse, PolicyApi.DeleteResourcePolicyError>`
- **Wire**: `DELETE /appmonitor/{Name}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteResourcePolicyResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `PolicyApi.DeleteResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"invalidPolicyRevisionIdException"` [400] `InvalidPolicyRevisionIdException` · `"policyNotFoundException"` [404] `PolicyNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyApi.DeleteResourcePolicyRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `policyRevisionId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteResourcePolicyResponse` | `deleteResourcePolicyResponseSchema` | `src/models/delete-resource-policy-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `InvalidPolicyRevisionIdException` | `invalidPolicyRevisionIdExceptionSchema` | `src/models/invalid-policy-revision-id-exception.ts` |
| `PolicyNotFoundException` | `policyNotFoundExceptionSchema` | `src/models/policy-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getResourcePolicy

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePolicy(request: PolicyApi.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise<GetResourcePolicyResponse, PolicyApi.GetResourcePolicyError>`
- **Wire**: `GET /appmonitor/{Name}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourcePolicyResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `PolicyApi.GetResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"policyNotFoundException"` [404] `PolicyNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyApi.GetResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourcePolicyResponse` | `getResourcePolicyResponseSchema` | `src/models/get-resource-policy-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `PolicyNotFoundException` | `policyNotFoundExceptionSchema` | `src/models/policy-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### putResourcePolicy

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putResourcePolicy(request: PolicyApi.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<RumPutResourcePolicyResponse, PolicyApi.PutResourcePolicyError>`
- **Wire**: `PUT /appmonitor/{Name}/policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RumPutResourcePolicyResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `PolicyApi.PutResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"invalidPolicyRevisionIdException"` [400] `InvalidPolicyRevisionIdException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyApi.PutResourcePolicyRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `AppmonitorPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppmonitorPolicyRequest` | `appmonitorPolicyRequestSchema` | `src/models/appmonitor-policy-request.ts` |
| `RumPutResourcePolicyResponse` | `rumPutResourcePolicyResponseSchema` | `src/models/rum-put-resource-policy-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `InvalidPolicyRevisionIdException` | `invalidPolicyRevisionIdExceptionSchema` | `src/models/invalid-policy-revision-id-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

