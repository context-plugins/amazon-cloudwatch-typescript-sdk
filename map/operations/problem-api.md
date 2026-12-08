<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProblemApi — operations

Accessor: `client.problemApi` · Source: `src/resources/problem-api.ts` · 3 operations · Request and error types: namespace `ProblemApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeProblem

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeProblem(request: ProblemApi.DescribeProblemRequestParams, options?: RequestOptions): ApiPromise<undefined, ProblemApi.DescribeProblemError>`
- **Wire**: `POST /#DescribeProblem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ProblemApi.DescribeProblemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProblemApi.DescribeProblemRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchProblemApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchProblemApi` | `xAmzTargetAmazonCloudWatchProblemApiSchema` | `src/models/xamz-target-amazon-cloud-watch-problem-api.ts` |

### listProblems

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProblems(request: ProblemApi.ListProblemsRequestParams, options?: RequestOptions): ApiPromise<undefined, ProblemApi.ListProblemsError>`
- **Wire**: `POST /#ListProblems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ProblemApi.ListProblemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProblemApi.ListProblemsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProblems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProblems` | `xAmzTargetListProblemsSchema` | `src/models/xamz-target-list-problems.ts` |

### updateProblem

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateProblem(request: ProblemApi.UpdateProblemRequestParams, options?: RequestOptions): ApiPromise<undefined, ProblemApi.UpdateProblemError>`
- **Wire**: `POST /#UpdateProblem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ProblemApi.UpdateProblemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProblemApi.UpdateProblemRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProblem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProblem` | `xAmzTargetUpdateProblemSchema` | `src/models/xamz-target-update-problem.ts` |

