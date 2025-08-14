# REST API GUIDE

## blogit-monetization-service

Orchestrates premium article access, payment status management, earnings allocation, transactional ledger, and payout/routing to authors and domains using Stripe.

## Architectural Design Credit and Contact Information

The architectural design of this microservice is credited to .
For inquiries, feedback, or further information regarding the architecture, please direct your communication to:

Email:

We encourage open communication and welcome any questions or discussions related to the architectural aspects of this microservice.

## Documentation Scope

Welcome to the official documentation for the Monetization Service's REST API. This document is designed to provide a comprehensive guide to interfacing with our Monetization Service exclusively through RESTful API endpoints.

**Intended Audience**

This documentation is intended for developers and integrators who are looking to interact with the Monetization Service via HTTP requests for purposes such as creating, updating, deleting and querying Monetization objects.

**Overview**

Within these pages, you will find detailed information on how to effectively utilize the REST API, including authentication methods, request and response formats, endpoint descriptions, and examples of common use cases.

Beyond REST
It's important to note that the Monetization Service also supports alternative methods of interaction, such as gRPC and messaging via a Message Broker. These communication methods are beyond the scope of this document. For information regarding these protocols, please refer to their respective documentation.

## Authentication And Authorization

To ensure secure access to the Monetization service's protected endpoints, a project-wide access token is required. This token serves as the primary method for authenticating requests to our service. However, it's important to note that access control varies across different routes:

**Protected Routes**:
Certain routes require specific authorization levels. Access to these routes is contingent upon the possession of a valid access token that meets the route-specific authorization criteria. Unauthorized requests to these routes will be rejected.

**Public Routes**:
The service also includes routes that are accessible without authentication. These public endpoints are designed for open access and do not require an access token.

### Token Locations

When including your access token in a request, ensure it is placed in one of the following specified locations. The service will sequentially search these locations for the token, utilizing the first one it encounters.

| Location             | Token Name / Param Name |
| -------------------- | ----------------------- |
| Query                | access_token            |
| Authorization Header | Bearer                  |
| Header               | blogit-access-token     |
| Cookie               | blogit-access-token     |

Please ensure the token is correctly placed in one of these locations, using the appropriate label as indicated. The service prioritizes these locations in the order listed, processing the first token it successfully identifies.

## Api Definitions

This section outlines the API endpoints available within the Monetization service. Each endpoint can receive parameters through various methods, meticulously described in the following definitions. It's important to understand the flexibility in how parameters can be included in requests to effectively interact with the Monetization service.

This service is configured to listen for HTTP requests on port `3005`,
serving both the main API interface and default administrative endpoints.

The following routes are available by default:

- **API Test Interface (API Face):** `/`
- **Swagger Documentation:** `/swagger`
- **Postman Collection Download:** `/getPostmanCollection`
- **Health Checks:** `/health` and `/admin/health`
- **Current Session Info:** `/currentuser`
- **Favicon:** `/favicon.ico`

This service is accessible via the following environment-specific URLs:

- **Preview:** `https://monetization-api-blogit.prw.mindbricks.com`
- **Staging:** `https://monetization-api-blogit.staging.mindbricks.com`
- **Production:** `https://monetization-api-blogit.prod.mindbricks.com`

**Parameter Inclusion Methods:**
Parameters can be incorporated into API requests in several ways, each with its designated location. Understanding these methods is crucial for correctly constructing your requests:

**Query Parameters:** Included directly in the URL's query string.

**Path Parameters:** Embedded within the URL's path.

**Body Parameters:** Sent within the JSON body of the request.

**Session Parameters:** Automatically read from the session object. This method is used for parameters that are intrinsic to the user's session, such as userId. When using an API that involves session parameters, you can omit these from your request. The service will automatically bind them to the route, provided that a session is associated with your request.

**Note on Session Parameters:**
Session parameters represent a unique method of parameter inclusion, relying on the context of the user's session. A common example of a session parameter is userId, which the service automatically associates with your request when a session exists. This feature ensures seamless integration of user-specific data without manual input for each request.

By adhering to the specified parameter inclusion methods, you can effectively utilize the Monetization service's API endpoints. For detailed information on each endpoint, including required parameters and their accepted locations, refer to the individual API definitions below.

### Common Parameters

The `Monetization` service's routes support several common parameters designed to modify and enhance the behavior of API requests. These parameters are not individually listed in the API route definitions to avoid repetition. Instead, refer to this section to understand how to leverage these common behaviors across different routes. Note that all common parameters should be included in the query part of the URL.

### Supported Common Parameters:

- **getJoins (BOOLEAN)**: Controls whether to retrieve associated objects along with the main object. By default, `getJoins` is assumed to be `true`. Set it to `false` if you prefer to receive only the main fields of an object, excluding its associations.

- **excludeCQRS (BOOLEAN)**: Applicable only when `getJoins` is `true`. By default, `excludeCQRS` is set to `false`. Enabling this parameter (`true`) omits non-local associations, which are typically more resource-intensive as they require querying external services like ElasticSearch for additional information. Use this to optimize response times and resource usage.

- **requestId (String)**: Identifies a request to enable tracking through the service's log chain. A random hex string of 32 characters is assigned by default. If you wish to use a custom `requestId`, simply include it in your query parameters.

- **caching (BOOLEAN)**: Determines the use of caching for query routes. By default, caching is enabled (`true`). To ensure the freshest data directly from the database, set this parameter to `false`, bypassing the cache.

- **cacheTTL (Integer)**: Specifies the Time-To-Live (TTL) for query caching, in seconds. This is particularly useful for adjusting the default caching duration (5 minutes) for `get list` queries. Setting a custom `cacheTTL` allows you to fine-tune the cache lifespan to meet your needs.

- **pageNumber (Integer)**: For paginated `get list` routes, this parameter selects which page of results to retrieve. The default is `1`, indicating the first page. To disable pagination and retrieve all results, set `pageNumber` to `0`.

- **pageRowCount (Integer)**: In conjunction with paginated routes, this parameter defines the number of records per page. The default value is `25`. Adjusting `pageRowCount` allows you to control the volume of data returned in a single request.

By utilizing these common parameters, you can tailor the behavior of API requests to suit your specific requirements, ensuring optimal performance and usability of the `Monetization` service.

### Error Response

If a request encounters an issue, whether due to a logical fault or a technical problem, the service responds with a standardized JSON error structure. The HTTP status code within this response indicates the nature of the error, utilizing commonly recognized codes for clarity:

- **400 Bad Request**: The request was improperly formatted or contained invalid parameters, preventing the server from processing it.
- **401 Unauthorized**: The request lacked valid authentication credentials or the credentials provided do not grant access to the requested resource.
- **404 Not Found**: The requested resource was not found on the server.
- **500 Internal Server Error**: The server encountered an unexpected condition that prevented it from fulfilling the request.

Each error response is structured to provide meaningful insight into the problem, assisting in diagnosing and resolving issues efficiently.

```js
{
  "result": "ERR",
  "status": 400,
  "message": "errMsg_organizationIdisNotAValidID",
  "errCode": 400,
  "date": "2024-03-19T12:13:54.124Z",
  "detail": "String"
}
```

### Object Structure of a Successfull Response

When the `Monetization` service processes requests successfully, it wraps the requested resource(s) within a JSON envelope. This envelope not only contains the data but also includes essential metadata, such as configuration details and pagination information, to enrich the response and provide context to the client.

**Key Characteristics of the Response Envelope:**

- **Data Presentation**: Depending on the nature of the request, the service returns either a single data object or an array of objects encapsulated within the JSON envelope.
  - **Creation and Update Routes**: These routes return the unmodified (pure) form of the data object(s), without any associations to other data objects.
  - **Delete Routes**: Even though the data is removed from the database, the last known state of the data object(s) is returned in its pure form.
  - **Get Requests**: A single data object is returned in JSON format.
  - **Get List Requests**: An array of data objects is provided, reflecting a collection of resources.

- **Data Structure and Joins**: The complexity of the data structure in the response can vary based on the route's architectural design and the join options specified in the request. The architecture might inherently limit join operations, or they might be dynamically controlled through query parameters.
  - **Pure Data Forms**: In some cases, the response mirrors the exact structure found in the primary data table, without extensions.
  - **Extended Data Forms**: Alternatively, responses might include data extended through joins with tables within the same service or aggregated from external sources, such as ElasticSearch indices related to other services.
  - **Join Varieties**: The extensions might involve one-to-one joins, resulting in single object associations, or one-to-many joins, leading to an array of objects. In certain instances, the data might even feature nested inclusions from other data objects.

**Design Considerations**: The structure of a route's response data is meticulously crafted during the service's architectural planning. This design ensures that responses adequately reflect the intended data relationships and service logic, providing clients with rich and meaningful information.

**Brief Data**: Certain routes return a condensed version of the object data, intentionally selecting only specific fields deemed useful for that request. In such instances, the route documentation will detail the properties included in the response, guiding developers on what to expect.

### API Response Structure

The API utilizes a standardized JSON envelope to encapsulate responses. This envelope is designed to consistently deliver both the requested data and essential metadata, ensuring that clients can efficiently interpret and utilize the response.

**HTTP Status Codes:**

- **200 OK**: This status code is returned for successful GET, GETLIST, UPDATE, or DELETE operations, indicating that the request has been processed successfully.
- **201 Created**: This status code is specific to CREATE operations, signifying that the requested resource has been successfully created.

**Success Response Format:**

For successful operations, the response includes a `"status": "OK"` property, signaling the successful execution of the request. The structure of a successful response is outlined below:

```json
{
  "status":"OK",
  "statusCode": 200,
  "elapsedMs":126,
  "ssoTime":120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName":"products",
  "method":"GET",
  "action":"getList",
  "appVersion":"Version",
  "rowCount":3
  "products":[{},{},{}],
  "paging": {
    "pageNumber":1,
    "pageRowCount":25,
    "totalRowCount":3,
    "pageCount":1
  },
  "filters": [],
  "uiPermissions": []
}
```

- **`products`**: In this example, this key contains the actual response content, which may be a single object or an array of objects depending on the operation performed.

**Handling Errors:**

For details on handling error scenarios and understanding the structure of error responses, please refer to the "Error Response" section provided earlier in this documentation. It outlines how error conditions are communicated, including the use of HTTP status codes and standardized JSON structures for error messages.

**Route Validation Layers:**

Route Validations may be executed in 4 different layers. The layer is a kind of time definition in the route life cycle. Note that while conditional check times are defined by layers, the fetch actions are defined by access times.

`layer1`: "The first layer of route life cycle which is just after the request parameters are validated and the request is in controller. Any script, validation or data operation in this layer can access the route parameters only. The beforeInstance data is not ready yet."

`layer2`: "The second layer of route life cycle which is just after beforeInstance data is collected before the main operation of the route and the main operation is not started yet. In this layer the collected supplementary data is accessable with the route parameters."

`layer3`: "The third layer of route life cycle which is just after the main operation of the route is completed. In this layer the main operation result is accessable with the beforeInstance data and route parameters. Note that the afterInstance data is not ready yet."

`layer4`: "The last layer of route life cycle which is just after afterInstance supplementary data is collected. In this layer the afterInstance data is accessable with the main operation result, beforeInstance data and route parameters."

## Resources

Monetization service provides the following resources which are stored in its own database as a data object. Note that a resource for an api access is a data object for the service.

### ArticleAccessOrder resource

_Resource Definition_ : Represents a single user&#39;s purchase/access of a premium/pay-to-read article. Tracks payment, status, and Stripe order data. Triggers Stripe payment flow.
_ArticleAccessOrder Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **userId** | ID | | | _ID of the user purchasing access to the article._ |
| **articleId** | ID | | | _ID of the article being purchased (premium/pay-to-read)._ |
| **price** | Double | | | _Amount charged for premium article access at time of order._ |
| **currency** | String | | | _Currency code for transaction (e.g. usd, eur)._ |
| **status** | Enum | | | _Payment/order status for the access purchase (0=created, 1=started, 2=canceled, 3=failed, 4=paid)._ |
| **statusUpdateDate** | Date | | | _Datetime when order/payment status last updated (for Stripe)._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### status Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **created** | `"created""` | 0 |
| **started** | `"started""` | 1 |
| **canceled** | `"canceled""` | 2 |
| **failed** | `"failed""` | 3 |
| **paid** | `"paid""` | 4 |

### Earning resource

_Resource Definition_ : Represents an earning allocation for a successful premium article purchase. Maps who/what earned and how much, references article, author, may reference a domain. Used in payout aggregation.
_Earning Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **articleAccessOrderId** | ID | | | _ID of the original article access order (purchase) that generated this earning._ |
| **beneficiaryType** | Enum | | | _Who/what is credited the earning: 0=author, 1=domain._ |
| **beneficiaryId** | ID | | | _ID of the beneficiary (author: userId, or domain: domainId) who receives the earning._ |
| **amount** | Double | | | _Amount allocated to the beneficiary from the purchase._ |
| **currency** | String | | | _Currency code for the earning._ |
| **payoutId** | ID | | | _References payout to which this earning is (or will be) attached (if paid out)._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### beneficiaryType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **author** | `"author""` | 0 |
| **domain** | `"domain""` | 1 |

### Payout resource

_Resource Definition_ : Represents a scheduled or completed payout to an author or domain. Holds amount, beneficiary, status, and Stripe payout identifiers.
_Payout Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **beneficiaryType** | Enum | | | _Beneficiary of this payout: 0=author, 1=domain._ |
| **beneficiaryId** | ID | | | _ID of author (user) or domain being paid out._ |
| **amount** | Double | | | _Total amount to be paid out in this payout batch._ |
| **currency** | String | | | _Payout currency code._ |
| **scheduledAt** | Date | | | _When this payout is scheduled (for reporting and concurrency control)._ |
| **stripePayoutId** | String | | | _Stripe payout identifier (if known). Used for payout verification/reconciliation._ |
| **status** | Enum | | | _Payout process status: 0=scheduled, 1=processing, 2=completed, 3=failed, 4=suspended, 5=canceled._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### beneficiaryType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **author** | `"author""` | 0 |
| **domain** | `"domain""` | 1 |

##### status Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **scheduled** | `"scheduled""` | 0 |
| **processing** | `"processing""` | 1 |
| **completed** | `"completed""` | 2 |
| **failed** | `"failed""` | 3 |
| **suspended** | `"suspended""` | 4 |
| **canceled** | `"canceled""` | 5 |

### MonetizationLedger resource

_Resource Definition_ : Monetization transaction ledger for all monetary actions (purchase, refund, payout, Stripe events, errors). Used for audits, analytics, and operational traceability.
_MonetizationLedger Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **eventType** | Enum | | | _Event type for this ledger entry: 0=purchase, 1=refund, 2=payout, 3=stripe_event, 4=error._ |
| **mainObjectType** | Enum | | | _Type of object linked: 0=order, 1=earning, 2=payout._ |
| **mainObjectId** | ID | | | _Id of the relevant object (order, earning, or payout)._ |
| **userId** | ID | | | _User involved (payer or beneficiary/actor, depending on event)._ |
| **amount** | Double | | | _Amount involved (positive or negative)._ |
| **currency** | String | | | _Currency for monetary events._ |
| **description** | String | | | _Description or note for event (optional)._ |
| **stripeEventId** | String | | | _Stripe event or object id involved (if relevant)._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### eventType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **purchase** | `"purchase""` | 0 |
| **refund** | `"refund""` | 1 |
| **payout** | `"payout""` | 2 |
| **stripe_event** | `"stripe_event""` | 3 |
| **error** | `"error""` | 4 |

##### mainObjectType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **order** | `"order""` | 0 |
| **earning** | `"earning""` | 1 |
| **payout** | `"payout""` | 2 |

### ArticleAccessOrderPayment resource

_Resource Definition_ : A payment storage object to store the payment life cyle of orders based on articleAccessOrder object. It is autocreated based on the source object&#39;s checkout config
_ArticleAccessOrderPayment Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **ownerId** | ID | | | _ An ID value to represent owner user who created the order_ |
| **orderId** | ID | | | _an ID value to represent the orderId which is the ID parameter of the source articleAccessOrder object_ |
| **paymentId** | String | | | _A String value to represent the paymentId which is generated on the Stripe gateway. This id may represent different objects due to the payment gateway and the chosen flow type_ |
| **paymentStatus** | String | | | _A string value to represent the payment status which belongs to the lifecyle of a Stripe payment._ |
| **statusLiteral** | String | | | _A string value to represent the logical payment status which belongs to the application lifecycle itself._ |
| **redirectUrl** | String | | | _A string value to represent return page of the frontend to show the result of the payment, this is used when the callback is made to server not the client._ |

### PaymentCustomer resource

_Resource Definition_ : A payment storage object to store the customer values of the payment platform
_PaymentCustomer Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **userId** | ID | | | _ An ID value to represent the user who is created as a stripe customer_ |
| **customerId** | String | | | _A string value to represent the customer id which is generated on the Stripe gateway. This id is used to represent the customer in the Stripe gateway_ |
| **platform** | String | | | _A String value to represent payment platform which is used to make the payment. It is stripe as default. It will be used to distinguesh the payment gateways in the future._ |

### PaymentMethod resource

_Resource Definition_ : A payment storage object to store the payment methods of the platform customers
_PaymentMethod Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **paymentMethodId** | String | | | _A string value to represent the id of the payment method on the payment platform._ |
| **userId** | ID | | | _ An ID value to represent the user who owns the payment method_ |
| **customerId** | String | | | _A string value to represent the customer id which is generated on the payment gateway._ |
| **cardHolderName** | String | | | _A string value to represent the name of the card holder. It can be different than the registered customer._ |
| **cardHolderZip** | String | | | _A string value to represent the zip code of the card holder. It is used for address verification in specific countries._ |
| **platform** | String | | | _A String value to represent payment platform which teh paymentMethod belongs. It is stripe as default. It will be used to distinguesh the payment gateways in the future._ |
| **cardInfo** | Object | | | _A Json value to store the card details of the payment method._ |

## Crud Routes

### Route: getArticleAccessOrder

_Route Definition_ : Get a single article access order by ID.

_Route Type_ : get

_Default access route_ : _GET_ `/articleaccessorders/:articleAccessOrderId`

#### Parameters

The getArticleAccessOrder api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| articleAccessOrderId | ID   | true     | request.params?.articleAccessOrderId |

To access the api you can use the **REST** controller with the path **GET /articleaccessorders/:articleAccessOrderId**

```js
axios({
  method: "GET",
  url: `/articleaccessorders/${articleAccessOrderId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": true }
}
```

### Route: createArticleAccessOrder

_Route Definition_ : Create a new article access order (initiate purchase flow/payment to access a premium article).

_Route Type_ : create

_Default access route_ : _POST_ `/articleaccessorders`

#### Parameters

The createArticleAccessOrder api has got 5 parameters

| Parameter        | Type   | Required | Population                     |
| ---------------- | ------ | -------- | ------------------------------ |
| articleId        | ID     | true     | request.body?.articleId        |
| price            | Double | true     | request.body?.price            |
| currency         | String | true     | request.body?.currency         |
| status           | Enum   | true     | request.body?.status           |
| statusUpdateDate | Date   | false    | request.body?.statusUpdateDate |

To access the api you can use the **REST** controller with the path **POST /articleaccessorders**

```js
axios({
  method: "POST",
  url: "/articleaccessorders",
  data: {
    articleId: "ID",
    price: "Double",
    currency: "String",
    status: "Enum",
    statusUpdateDate: "Date",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": true }
}
```

### Route: updateArticleAccessOrder

_Route Definition_ : Update (typically status) an article access order. Used on Stripe webhook/callback.

_Route Type_ : update

_Default access route_ : _PATCH_ `/articleaccessorders/:articleAccessOrderId`

#### Parameters

The updateArticleAccessOrder api has got 3 parameters

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| articleAccessOrderId | ID   | true     | request.params?.articleAccessOrderId |
| status               | Enum | false    | request.body?.status                 |
| statusUpdateDate     | Date | false    | request.body?.statusUpdateDate       |

To access the api you can use the **REST** controller with the path **PATCH /articleaccessorders/:articleAccessOrderId**

```js
axios({
  method: "PATCH",
  url: `/articleaccessorders/${articleAccessOrderId}`,
  data: {
    status: "Enum",
    statusUpdateDate: "Date",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": true }
}
```

### Route: deleteArticleAccessOrder

_Route Definition_ : Soft delete an article access order (logical deletion).

_Route Type_ : delete

_Default access route_ : _DELETE_ `/articleaccessorders/:articleAccessOrderId`

#### Parameters

The deleteArticleAccessOrder api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| articleAccessOrderId | ID   | true     | request.params?.articleAccessOrderId |

To access the api you can use the **REST** controller with the path **DELETE /articleaccessorders/:articleAccessOrderId**

```js
axios({
  method: "DELETE",
  url: `/articleaccessorders/${articleAccessOrderId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": false }
}
```

### Route: listArticleAccessOrders

_Route Definition_ : List article access orders with filtering (by user, article, status, etc).

_Route Type_ : getList

_Default access route_ : _GET_ `/articleaccessorders`

The listArticleAccessOrders api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /articleaccessorders**

```js
axios({
  method: "GET",
  url: "/articleaccessorders",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrders`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrders",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "articleAccessOrders": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: checkoutstartArticleAccessOrder

_Route Type_ : update

_Default access route_ : _PATCH_ `/startcheckout/articleAccessOrder/:articleAccessOrderId`

#### Parameters

The checkoutstartArticleAccessOrder api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| articleAccessOrderId | ID   | true     | request.params?.articleAccessOrderId |

To access the api you can use the **REST** controller with the path **PATCH /startcheckout/articleAccessOrder/:articleAccessOrderId**

```js
axios({
  method: "PATCH",
  url: `/startcheckout/articleAccessOrder/${articleAccessOrderId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": true }
}
```

### Route: checkoutcompleteArticleAccessOrder

_Route Type_ : update

_Default access route_ : _PATCH_ `/completecheckout/articleAccessOrder/:articleAccessOrderId`

#### Parameters

The checkoutcompleteArticleAccessOrder api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| articleAccessOrderId | ID   | true     | request.params?.articleAccessOrderId |

To access the api you can use the **REST** controller with the path **PATCH /completecheckout/articleAccessOrder/:articleAccessOrderId**

```js
axios({
  method: "PATCH",
  url: `/completecheckout/articleAccessOrder/${articleAccessOrderId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": true }
}
```

### Route: checkoutrefreshArticleAccessOrder

_Route Type_ : update

_Default access route_ : _PATCH_ `/refreshcheckout/articleAccessOrder/:articleAccessOrderId`

#### Parameters

The checkoutrefreshArticleAccessOrder api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| articleAccessOrderId | ID   | true     | request.params?.articleAccessOrderId |

To access the api you can use the **REST** controller with the path **PATCH /refreshcheckout/articleAccessOrder/:articleAccessOrderId**

```js
axios({
  method: "PATCH",
  url: `/refreshcheckout/articleAccessOrder/${articleAccessOrderId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrder`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrder",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrder": { "id": "ID", "isActive": true }
}
```

### Route: getEarning

_Route Definition_ : Get a single earning record by its id.

_Route Type_ : get

_Default access route_ : _GET_ `/earnings/:earningId`

#### Parameters

The getEarning api has got 1 parameter

| Parameter | Type | Required | Population                |
| --------- | ---- | -------- | ------------------------- |
| earningId | ID   | true     | request.params?.earningId |

To access the api you can use the **REST** controller with the path **GET /earnings/:earningId**

```js
axios({
  method: "GET",
  url: `/earnings/${earningId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`earning`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "earning",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "earning": { "id": "ID", "isActive": true }
}
```

### Route: createEarning

_Route Definition_ : Create an earning allocation for author or domain after a successful article access/pay-to-read order.

_Route Type_ : create

_Default access route_ : _POST_ `/earnings`

#### Parameters

The createEarning api has got 6 parameters

| Parameter            | Type   | Required | Population                         |
| -------------------- | ------ | -------- | ---------------------------------- |
| articleAccessOrderId | ID     | true     | request.body?.articleAccessOrderId |
| beneficiaryType      | Enum   | true     | request.body?.beneficiaryType      |
| beneficiaryId        | ID     | true     | request.body?.beneficiaryId        |
| amount               | Double | true     | request.body?.amount               |
| currency             | String | true     | request.body?.currency             |
| payoutId             | ID     | false    | request.body?.payoutId             |

To access the api you can use the **REST** controller with the path **POST /earnings**

```js
axios({
  method: "POST",
  url: "/earnings",
  data: {
    articleAccessOrderId: "ID",
    beneficiaryType: "Enum",
    beneficiaryId: "ID",
    amount: "Double",
    currency: "String",
    payoutId: "ID",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`earning`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "earning",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "earning": { "id": "ID", "isActive": true }
}
```

### Route: updateEarning

_Route Definition_ : Update (assign payout) or flag an earning record.

_Route Type_ : update

_Default access route_ : _PATCH_ `/earnings/:earningId`

#### Parameters

The updateEarning api has got 2 parameters

| Parameter | Type | Required | Population                |
| --------- | ---- | -------- | ------------------------- |
| earningId | ID   | true     | request.params?.earningId |
| payoutId  | ID   | false    | request.body?.payoutId    |

To access the api you can use the **REST** controller with the path **PATCH /earnings/:earningId**

```js
axios({
  method: "PATCH",
  url: `/earnings/${earningId}`,
  data: {
    payoutId: "ID",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`earning`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "earning",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "earning": { "id": "ID", "isActive": true }
}
```

### Route: deleteEarning

_Route Definition_ : Delete (soft) an earning record (rare, mostly for correction/audit).

_Route Type_ : delete

_Default access route_ : _DELETE_ `/earnings/:earningId`

#### Parameters

The deleteEarning api has got 1 parameter

| Parameter | Type | Required | Population                |
| --------- | ---- | -------- | ------------------------- |
| earningId | ID   | true     | request.params?.earningId |

To access the api you can use the **REST** controller with the path **DELETE /earnings/:earningId**

```js
axios({
  method: "DELETE",
  url: `/earnings/${earningId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`earning`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "earning",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "earning": { "id": "ID", "isActive": false }
}
```

### Route: listEarnings

_Route Definition_ : List earning records, filterable by order, beneficiary, payout, etc. For dashboard payouts and history.

_Route Type_ : getList

_Default access route_ : _GET_ `/earnings`

The listEarnings api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /earnings**

```js
axios({
  method: "GET",
  url: "/earnings",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`earnings`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "earnings",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "earnings": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getPayout

_Route Definition_ : Get payout record by id.

_Route Type_ : get

_Default access route_ : _GET_ `/payouts/:payoutId`

#### Parameters

The getPayout api has got 1 parameter

| Parameter | Type | Required | Population               |
| --------- | ---- | -------- | ------------------------ |
| payoutId  | ID   | true     | request.params?.payoutId |

To access the api you can use the **REST** controller with the path **GET /payouts/:payoutId**

```js
axios({
  method: "GET",
  url: `/payouts/${payoutId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`payout`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "payout",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "payout": { "id": "ID", "isActive": true }
}
```

### Route: createPayout

_Route Definition_ : Schedule/initiate a payout for an author or domain. Pending approval/Stripe processing.

_Route Type_ : create

_Default access route_ : _POST_ `/payouts`

#### Parameters

The createPayout api has got 7 parameters

| Parameter       | Type   | Required | Population                    |
| --------------- | ------ | -------- | ----------------------------- |
| beneficiaryType | Enum   | true     | request.body?.beneficiaryType |
| beneficiaryId   | ID     | true     | request.body?.beneficiaryId   |
| amount          | Double | true     | request.body?.amount          |
| currency        | String | true     | request.body?.currency        |
| scheduledAt     | Date   | true     | request.body?.scheduledAt     |
| stripePayoutId  | String | false    | request.body?.stripePayoutId  |
| status          | Enum   | true     | request.body?.status          |

To access the api you can use the **REST** controller with the path **POST /payouts**

```js
axios({
  method: "POST",
  url: "/payouts",
  data: {
    beneficiaryType: "Enum",
    beneficiaryId: "ID",
    amount: "Double",
    currency: "String",
    scheduledAt: "Date",
    stripePayoutId: "String",
    status: "Enum",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`payout`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "payout",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "payout": { "id": "ID", "isActive": true }
}
```

### Route: updatePayout

_Route Definition_ : Update payout record: mark as completed, failed, or update Stripe payout id.

_Route Type_ : update

_Default access route_ : _PATCH_ `/payouts/:payoutId`

#### Parameters

The updatePayout api has got 4 parameters

| Parameter      | Type   | Required | Population                   |
| -------------- | ------ | -------- | ---------------------------- |
| payoutId       | ID     | true     | request.params?.payoutId     |
| amount         | Double | false    | request.body?.amount         |
| stripePayoutId | String | false    | request.body?.stripePayoutId |
| status         | Enum   | false    | request.body?.status         |

To access the api you can use the **REST** controller with the path **PATCH /payouts/:payoutId**

```js
axios({
  method: "PATCH",
  url: `/payouts/${payoutId}`,
  data: {
    amount: "Double",
    stripePayoutId: "String",
    status: "Enum",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`payout`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "payout",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "payout": { "id": "ID", "isActive": true }
}
```

### Route: deletePayout

_Route Definition_ : Delete (soft) a payout record (may be needed for correction/audit).

_Route Type_ : delete

_Default access route_ : _DELETE_ `/payouts/:payoutId`

#### Parameters

The deletePayout api has got 1 parameter

| Parameter | Type | Required | Population               |
| --------- | ---- | -------- | ------------------------ |
| payoutId  | ID   | true     | request.params?.payoutId |

To access the api you can use the **REST** controller with the path **DELETE /payouts/:payoutId**

```js
axios({
  method: "DELETE",
  url: `/payouts/${payoutId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`payout`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "payout",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "payout": { "id": "ID", "isActive": false }
}
```

### Route: listPayouts

_Route Definition_ : List payouts, filterable by beneficiary and status for dashboard/reporting.

_Route Type_ : getList

_Default access route_ : _GET_ `/payouts`

The listPayouts api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /payouts**

```js
axios({
  method: "GET",
  url: "/payouts",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`payouts`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "payouts",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "payouts": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getMonetizationLedger

_Route Definition_ : Get a single monetization ledger record.

_Route Type_ : get

_Default access route_ : _GET_ `/monetizationledgers/:monetizationLedgerId`

#### Parameters

The getMonetizationLedger api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| monetizationLedgerId | ID   | true     | request.params?.monetizationLedgerId |

To access the api you can use the **REST** controller with the path **GET /monetizationledgers/:monetizationLedgerId**

```js
axios({
  method: "GET",
  url: `/monetizationledgers/${monetizationLedgerId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`monetizationLedger`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "monetizationLedger",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "monetizationLedger": { "id": "ID", "isActive": true }
}
```

### Route: createMonetizationLedger

_Route Definition_ : Create a new ledger entry for a monetization event (purchase, refund, payout, Stripe event, error, etc).

_Route Type_ : create

_Default access route_ : _POST_ `/monetizationledgers`

#### Parameters

The createMonetizationLedger api has got 8 parameters

| Parameter      | Type   | Required | Population                   |
| -------------- | ------ | -------- | ---------------------------- |
| eventType      | Enum   | true     | request.body?.eventType      |
| mainObjectType | Enum   | false    | request.body?.mainObjectType |
| mainObjectId   | ID     | false    | request.body?.mainObjectId   |
| userId         | ID     | false    | request.body?.userId         |
| amount         | Double | false    | request.body?.amount         |
| currency       | String | false    | request.body?.currency       |
| description    | String | false    | request.body?.description    |
| stripeEventId  | String | false    | request.body?.stripeEventId  |

To access the api you can use the **REST** controller with the path **POST /monetizationledgers**

```js
axios({
  method: "POST",
  url: "/monetizationledgers",
  data: {
    eventType: "Enum",
    mainObjectType: "Enum",
    mainObjectId: "ID",
    userId: "ID",
    amount: "Double",
    currency: "String",
    description: "String",
    stripeEventId: "String",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`monetizationLedger`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "monetizationLedger",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "monetizationLedger": { "id": "ID", "isActive": true }
}
```

### Route: updateMonetizationLedger

_Route Definition_ : Update (in case correction/event addendum needed) a ledger record.

_Route Type_ : update

_Default access route_ : _PATCH_ `/monetizationledgers/:monetizationLedgerId`

#### Parameters

The updateMonetizationLedger api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| monetizationLedgerId | ID   | true     | request.params?.monetizationLedgerId |

To access the api you can use the **REST** controller with the path **PATCH /monetizationledgers/:monetizationLedgerId**

```js
axios({
  method: "PATCH",
  url: `/monetizationledgers/${monetizationLedgerId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`monetizationLedger`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "monetizationLedger",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "monetizationLedger": { "id": "ID", "isActive": true }
}
```

### Route: deleteMonetizationLedger

_Route Definition_ : Delete (soft) a ledger record (should only occur for correction/audit).

_Route Type_ : delete

_Default access route_ : _DELETE_ `/monetizationledgers/:monetizationLedgerId`

#### Parameters

The deleteMonetizationLedger api has got 1 parameter

| Parameter            | Type | Required | Population                           |
| -------------------- | ---- | -------- | ------------------------------------ |
| monetizationLedgerId | ID   | true     | request.params?.monetizationLedgerId |

To access the api you can use the **REST** controller with the path **DELETE /monetizationledgers/:monetizationLedgerId**

```js
axios({
  method: "DELETE",
  url: `/monetizationledgers/${monetizationLedgerId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`monetizationLedger`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "monetizationLedger",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "monetizationLedger": { "id": "ID", "isActive": false }
}
```

### Route: listMonetizationLedger

_Route Definition_ : List ledger entries for audit, analytics, and reporting (eventType filterable).

_Route Type_ : getList

_Default access route_ : _GET_ `/monetizationledger`

The listMonetizationLedger api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /monetizationledger**

```js
axios({
  method: "GET",
  url: "/monetizationledger",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`monetizationLedgers`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "monetizationLedgers",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "monetizationLedgers": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getPayment

_Route Type_ : get

_Default access route_ : _GET_ `/payment/:articleAccessOrderPaymentId`

#### Parameters

The getPayment api has got 1 parameter

| Parameter                   | Type | Required | Population                                  |
| --------------------------- | ---- | -------- | ------------------------------------------- |
| articleAccessOrderPaymentId | ID   | true     | request.params?.articleAccessOrderPaymentId |

To access the api you can use the **REST** controller with the path **GET /payment/:articleAccessOrderPaymentId**

```js
axios({
  method: "GET",
  url: `/payment/${articleAccessOrderPaymentId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayment`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayment",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrderPayment": { "id": "ID", "isActive": true }
}
```

### Route: getPaymentByOrderId

_Route Type_ : get

_Default access route_ : _GET_ `/paymentbyorderid/:articleAccessOrderPaymentId`

#### Parameters

The getPaymentByOrderId api has got 1 parameter

| Parameter                   | Type | Required | Population                                  |
| --------------------------- | ---- | -------- | ------------------------------------------- |
| articleAccessOrderPaymentId | ID   | true     | request.params?.articleAccessOrderPaymentId |

To access the api you can use the **REST** controller with the path **GET /paymentbyorderid/:articleAccessOrderPaymentId**

```js
axios({
  method: "GET",
  url: `/paymentbyorderid/${articleAccessOrderPaymentId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayment`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayment",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrderPayment": { "id": "ID", "isActive": true }
}
```

### Route: getPaymentByPaymentId

_Route Type_ : get

_Default access route_ : _GET_ `/paymentbypaymentid/:articleAccessOrderPaymentId`

#### Parameters

The getPaymentByPaymentId api has got 1 parameter

| Parameter                   | Type | Required | Population                                  |
| --------------------------- | ---- | -------- | ------------------------------------------- |
| articleAccessOrderPaymentId | ID   | true     | request.params?.articleAccessOrderPaymentId |

To access the api you can use the **REST** controller with the path **GET /paymentbypaymentid/:articleAccessOrderPaymentId**

```js
axios({
  method: "GET",
  url: `/paymentbypaymentid/${articleAccessOrderPaymentId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayment`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayment",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrderPayment": { "id": "ID", "isActive": true }
}
```

### Route: createPayment

_Route Type_ : create

_Default access route_ : _POST_ `/payment`

#### Parameters

The createPayment api has got 5 parameters

| Parameter     | Type   | Required | Population                  |
| ------------- | ------ | -------- | --------------------------- |
| orderId       | ID     | true     | request.body?.orderId       |
| paymentId     | String | true     | request.body?.paymentId     |
| paymentStatus | String | true     | request.body?.paymentStatus |
| statusLiteral | String | true     | request.body?.statusLiteral |
| redirectUrl   | String | false    | request.body?.redirectUrl   |

To access the api you can use the **REST** controller with the path **POST /payment**

```js
axios({
  method: "POST",
  url: "/payment",
  data: {
    orderId: "ID",
    paymentId: "String",
    paymentStatus: "String",
    statusLiteral: "String",
    redirectUrl: "String",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayment`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayment",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrderPayment": { "id": "ID", "isActive": true }
}
```

### Route: updatePayment

_Route Type_ : update

_Default access route_ : _PATCH_ `/payment/:articleAccessOrderPaymentId`

#### Parameters

The updatePayment api has got 5 parameters

| Parameter                   | Type   | Required | Population                                  |
| --------------------------- | ------ | -------- | ------------------------------------------- |
| articleAccessOrderPaymentId | ID     | true     | request.params?.articleAccessOrderPaymentId |
| paymentId                   | String | false    | request.body?.paymentId                     |
| paymentStatus               | String | false    | request.body?.paymentStatus                 |
| statusLiteral               | String | false    | request.body?.statusLiteral                 |
| redirectUrl                 | String | false    | request.body?.redirectUrl                   |

To access the api you can use the **REST** controller with the path **PATCH /payment/:articleAccessOrderPaymentId**

```js
axios({
  method: "PATCH",
  url: `/payment/${articleAccessOrderPaymentId}`,
  data: {
    paymentId: "String",
    paymentStatus: "String",
    statusLiteral: "String",
    redirectUrl: "String",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayment`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayment",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrderPayment": { "id": "ID", "isActive": true }
}
```

### Route: listPayments

_Route Type_ : getList

_Default access route_ : _GET_ `/payments`

The listPayments api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /payments**

```js
axios({
  method: "GET",
  url: "/payments",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayments`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayments",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "articleAccessOrderPayments": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: deletePayment

_Route Type_ : delete

_Default access route_ : _DELETE_ `/payment/:articleAccessOrderPaymentId`

#### Parameters

The deletePayment api has got 1 parameter

| Parameter                   | Type | Required | Population                                  |
| --------------------------- | ---- | -------- | ------------------------------------------- |
| articleAccessOrderPaymentId | ID   | true     | request.params?.articleAccessOrderPaymentId |

To access the api you can use the **REST** controller with the path **DELETE /payment/:articleAccessOrderPaymentId**

```js
axios({
  method: "DELETE",
  url: `/payment/${articleAccessOrderPaymentId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`articleAccessOrderPayment`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "articleAccessOrderPayment",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "articleAccessOrderPayment": { "id": "ID", "isActive": false }
}
```

### Route: getCustomerByUserId

_Route Type_ : get

_Default access route_ : _GET_ `/paymentcustomers/:userId`

#### Parameters

The getCustomerByUserId api has got 1 parameter

| Parameter | Type | Required | Population             |
| --------- | ---- | -------- | ---------------------- |
| userId    | ID   | true     | request.params?.userId |

To access the api you can use the **REST** controller with the path **GET /paymentcustomers/:userId**

```js
axios({
  method: "GET",
  url: `/paymentcustomers/${userId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`paymentCustomer`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "paymentCustomer",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "paymentCustomer": { "id": "ID", "isActive": true }
}
```

### Route: listCustomers

_Route Type_ : getList

_Default access route_ : _GET_ `/customers`

The listCustomers api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /customers**

```js
axios({
  method: "GET",
  url: "/customers",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`paymentCustomers`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "paymentCustomers",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "paymentCustomers": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: listethods

_Route Type_ : getList

_Default access route_ : _GET_ `/listethods`

The listethods api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /listethods**

```js
axios({
  method: "GET",
  url: "/listethods",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`paymentMethods`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "paymentMethods",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "paymentMethods": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Authentication Specific Routes

### Common Routes

### Route: currentuser

_Route Definition_: Retrieves the currently authenticated user's session information.

_Route Type_: sessionInfo

_Access Route_: `GET /currentuser`

#### Parameters

This route does **not** require any request parameters.

#### Behavior

- Returns the authenticated session object associated with the current access token.
- If no valid session exists, responds with a 401 Unauthorized.

```js
// Sample GET /currentuser call
axios.get("/currentuser", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**
Returns the session object, including user-related data and token information.

```
{
  "sessionId": "9cf23fa8-07d4-4e7c-80a6-ec6d6ac96bb9",
  "userId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
  "email": "user@example.com",
  "fullname": "John Doe",
  "roleId": "user",
  "tenantId": "abc123",
  "accessToken": "jwt-token-string",
  ...
}
```

**Error Response**
**401 Unauthorized:** No active session found.

```
{
  "status": "ERR",
  "message": "No login found"
}
```

**Notes**

- This route is typically used by frontend or mobile applications to fetch the current session state after login.
- The returned session includes key user identity fields, tenant information (if applicable), and the access token for further authenticated requests.
- Always ensure a valid access token is provided in the request to retrieve the session.

### Route: permissions

`*Route Definition*`: Retrieves all effective permission records assigned to the currently authenticated user.

`*Route Type*`: permissionFetch

_Access Route_: `GET /permissions`

#### Parameters

This route does **not** require any request parameters.

#### Behavior

- Fetches all active permission records (`givenPermissions` entries) associated with the current user session.
- Returns a full array of permission objects.
- Requires a valid session (`access token`) to be available.

```js
// Sample GET /permissions call
axios.get("/permissions", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**

Returns an array of permission objects.

```json
[
  {
    "id": "perm1",
    "permissionName": "adminPanel.access",
    "roleId": "admin",
    "subjectUserId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
    "subjectUserGroupId": null,
    "objectId": null,
    "canDo": true,
    "tenantCodename": "store123"
  },
  {
    "id": "perm2",
    "permissionName": "orders.manage",
    "roleId": null,
    "subjectUserId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
    "subjectUserGroupId": null,
    "objectId": null,
    "canDo": true,
    "tenantCodename": "store123"
  }
]
```

Each object reflects a single permission grant, aligned with the givenPermissions model:

- `**permissionName**`: The permission the user has.
- `**roleId**`: If the permission was granted through a role. -` **subjectUserId**`: If directly granted to the user.
- `**subjectUserGroupId**`: If granted through a group.
- `**objectId**`: If tied to a specific object (OBAC).
- `**canDo**`: True or false flag to represent if permission is active or restricted.

**Error Responses**

- **401 Unauthorized**: No active session found.

```json
{
  "status": "ERR",
  "message": "No login found"
}
```

- **500 Internal Server Error**: Unexpected error fetching permissions.

**Notes**

- The /permissions route is available across all backend services generated by Mindbricks, not just the auth service.
- Auth service: Fetches permissions freshly from the live database (givenPermissions table).
- Other services: Typically use a cached or projected view of permissions stored in a common ElasticSearch store, optimized for faster authorization checks.

> **Tip**:
> Applications can cache permission results client-side or server-side, but should occasionally refresh by calling this endpoint, especially after login or permission-changing operations.

### Route: permissions/:permissionName

_Route Definition_: Checks whether the current user has access to a specific permission, and provides a list of scoped object exceptions or inclusions.

_Route Type_: permissionScopeCheck

_Access Route_: `GET /permissions/:permissionName`

#### Parameters

| Parameter      | Type   | Required | Population                      |
| -------------- | ------ | -------- | ------------------------------- |
| permissionName | String | Yes      | `request.params.permissionName` |

#### Behavior

- Evaluates whether the current user **has access** to the given `permissionName`.
- Returns a structured object indicating:
  - Whether the permission is generally granted (`canDo`)
  - Which object IDs are explicitly included or excluded from access (`exceptions`)
- Requires a valid session (`access token`).

```js
// Sample GET /permissions/orders.manage
axios.get("/permissions/orders.manage", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**

```json
{
  "canDo": true,
  "exceptions": [
    "a1f2e3d4-xxxx-yyyy-zzzz-object1",
    "b2c3d4e5-xxxx-yyyy-zzzz-object2"
  ]
}
```

- If `canDo` is `true`, the user generally has the permission, but not for the objects listed in `exceptions` (i.e., restrictions).
- If `canDo` is `false`, the user does not have the permission by default — but only for the objects in `exceptions`, they do have permission (i.e., selective overrides).
- The exceptions array contains valid **UUID strings**, each corresponding to an object ID (typically from the data model targeted by the permission).

## Copyright

All sources, documents and other digital materials are copyright of .

## About Us

For more information please visit our website: .

.
.
