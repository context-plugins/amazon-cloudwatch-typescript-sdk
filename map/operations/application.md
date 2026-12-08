<!-- Generated file — do not edit; regenerated with the SDK. -->

# Application — operations

Accessor: `client.application` · Source: `src/resources/application.ts` · 5 operations · Request and error types: namespace `Application`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApplication

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createApplication(request: Application.CreateApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, Application.CreateApplicationError>`
- **Wire**: `POST /#CreateApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Application.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Application.CreateApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchApplicationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchApplicationApi` | `xAmzTargetAmazonCloudWatchApplicationApiSchema` | `src/models/xamz-target-amazon-cloud-watch-application-api.ts` |

### deleteApplication

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApplication(request: Application.DeleteApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, Application.DeleteApplicationError>`
- **Wire**: `POST /#DeleteApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Application.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Application.DeleteApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApplication` | `xAmzTargetDeleteApplicationSchema` | `src/models/xamz-target-delete-application.ts` |

### describeApplication

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeApplication(request: Application.DescribeApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, Application.DescribeApplicationError>`
- **Wire**: `POST /#DescribeApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Application.DescribeApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Application.DescribeApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeApplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeApplication` | `xAmzTargetDescribeApplicationSchema` | `src/models/xamz-target-describe-application.ts` |

### listApplications

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApplications(request: Application.ListApplicationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Application.ListApplicationsError>`
- **Wire**: `POST /#ListApplications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Application.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Application.ListApplicationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplications` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplications` | `xAmzTargetListApplicationsSchema` | `src/models/xamz-target-list-applications.ts` |

### updateApplication

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateApplication(request: Application.UpdateApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, Application.UpdateApplicationError>`
- **Wire**: `POST /#UpdateApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Application.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Application.UpdateApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateApplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateApplication` | `xAmzTargetUpdateApplicationSchema` | `src/models/xamz-target-update-application.ts` |

