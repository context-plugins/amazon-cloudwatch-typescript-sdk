<!-- Generated file — do not edit; regenerated with the SDK. -->

# QueryDefinitionApi — operations

Accessor: `client.queryDefinitionApi` · Source: `src/resources/query-definition-api.ts` · 3 operations · Request and error types: namespace `QueryDefinitionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteQueryDefinition

- **Signature**: `deleteQueryDefinition(request: QueryDefinitionApi.DeleteQueryDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryDefinitionApi.DeleteQueryDefinitionError>`
- **Wire**: `POST /#DeleteQueryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `QueryDefinitionApi.DeleteQueryDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryDefinitionApi.DeleteQueryDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchQueryDefinitionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchQueryDefinitionApi` | `xAmzTargetAmazonCloudWatchQueryDefinitionApiSchema` | `src/models/xamz-target-amazon-cloud-watch-query-definition-api.ts` |

### describeQueryDefinitions

- **Signature**: `describeQueryDefinitions(request: QueryDefinitionApi.DescribeQueryDefinitionsRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryDefinitionApi.DescribeQueryDefinitionsError>`
- **Wire**: `POST /#DescribeQueryDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `QueryDefinitionApi.DescribeQueryDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryDefinitionApi.DescribeQueryDefinitionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeQueryDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeQueryDefinitions` | `xAmzTargetDescribeQueryDefinitionsSchema` | `src/models/xamz-target-describe-query-definitions.ts` |

### putQueryDefinition

- **Signature**: `putQueryDefinition(request: QueryDefinitionApi.PutQueryDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryDefinitionApi.PutQueryDefinitionError>`
- **Wire**: `POST /#PutQueryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `QueryDefinitionApi.PutQueryDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryDefinitionApi.PutQueryDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutQueryDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutQueryDefinition` | `xAmzTargetPutQueryDefinitionSchema` | `src/models/xamz-target-put-query-definition.ts` |

