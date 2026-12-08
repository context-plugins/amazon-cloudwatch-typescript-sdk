<!-- Generated file — do not edit; regenerated with the SDK. -->

# Component — operations

Accessor: `client.component` · Source: `src/resources/component.ts` · 5 operations · Request and error types: namespace `Component`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createComponent

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createComponent(request: Component.CreateComponentRequestParams, options?: RequestOptions): ApiPromise<undefined, Component.CreateComponentError>`
- **Wire**: `POST /#CreateComponent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Component.CreateComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Component.CreateComponentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchComponentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchComponentApi` | `xAmzTargetAmazonCloudWatchComponentApiSchema` | `src/models/xamz-target-amazon-cloud-watch-component-api.ts` |

### deleteComponent

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteComponent(request: Component.DeleteComponentRequestParams, options?: RequestOptions): ApiPromise<undefined, Component.DeleteComponentError>`
- **Wire**: `POST /#DeleteComponent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Component.DeleteComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Component.DeleteComponentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteComponent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteComponent` | `xAmzTargetDeleteComponentSchema` | `src/models/xamz-target-delete-component.ts` |

### describeComponent

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeComponent(request: Component.DescribeComponentRequestParams, options?: RequestOptions): ApiPromise<undefined, Component.DescribeComponentError>`
- **Wire**: `POST /#DescribeComponent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Component.DescribeComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Component.DescribeComponentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeComponent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeComponent` | `xAmzTargetDescribeComponentSchema` | `src/models/xamz-target-describe-component.ts` |

### listComponents

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listComponents(request: Component.ListComponentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Component.ListComponentsError>`
- **Wire**: `POST /#ListComponents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Component.ListComponentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Component.ListComponentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListComponents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListComponents` | `xAmzTargetListComponentsSchema` | `src/models/xamz-target-list-components.ts` |

### updateComponent

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateComponent(request: Component.UpdateComponentRequestParams, options?: RequestOptions): ApiPromise<undefined, Component.UpdateComponentError>`
- **Wire**: `POST /#UpdateComponent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Component.UpdateComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Component.UpdateComponentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateComponent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateComponent` | `xAmzTargetUpdateComponentSchema` | `src/models/xamz-target-update-component.ts` |

