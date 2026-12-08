<!-- Generated file — do not edit; regenerated with the SDK. -->

# Transformer — operations

Accessor: `client.transformer` · Source: `src/resources/transformer.ts` · 4 operations · Request and error types: namespace `Transformer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteTransformer

- **Signature**: `deleteTransformer(request: Transformer.DeleteTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformer.DeleteTransformerError>`
- **Wire**: `POST /#DeleteTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Transformer.DeleteTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformer.DeleteTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchTransformerApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchTransformerApi` | `xAmzTargetAmazonCloudWatchTransformerApiSchema` | `src/models/xamz-target-amazon-cloud-watch-transformer-api.ts` |

### getTransformer

- **Signature**: `getTransformer(request: Transformer.GetTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformer.GetTransformerError>`
- **Wire**: `POST /#GetTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Transformer.GetTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformer.GetTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTransformer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTransformer` | `xAmzTargetGetTransformerSchema` | `src/models/xamz-target-get-transformer.ts` |

### putTransformer

- **Signature**: `putTransformer(request: Transformer.PutTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformer.PutTransformerError>`
- **Wire**: `POST /#PutTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Transformer.PutTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformer.PutTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutTransformer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutTransformer` | `xAmzTargetPutTransformerSchema` | `src/models/xamz-target-put-transformer.ts` |

### testTransformer

- **Signature**: `testTransformer(request: Transformer.TestTransformerRequestParams, options?: RequestOptions): ApiPromise<undefined, Transformer.TestTransformerError>`
- **Wire**: `POST /#TestTransformer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Transformer.TestTransformerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transformer.TestTransformerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestTransformer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestTransformer` | `xAmzTargetTestTransformerSchema` | `src/models/xamz-target-test-transformer.ts` |

