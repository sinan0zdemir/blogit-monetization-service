# EVENT GUIDE

## blogit-monetization-service

Orchestrates premium article access, payment status management, earnings allocation, transactional ledger, and payout/routing to authors and domains using Stripe.

## Architectural Design Credit and Contact Information

The architectural design of this microservice is credited to . For inquiries, feedback, or further information regarding the architecture, please direct your communication to:

Email:

We encourage open communication and welcome any questions or discussions related to the architectural aspects of this microservice.

# Documentation Scope

Welcome to the official documentation for the `Monetization` Service Event descriptions. This guide is dedicated to detailing how to subscribe to and listen for state changes within the `Monetization` Service, offering an exclusive focus on event subscription mechanisms.

**Intended Audience**

This documentation is aimed at developers and integrators looking to monitor `Monetization` Service state changes. It is especially relevant for those wishing to implement or enhance business logic based on interactions with `Monetization` objects.

**Overview**

This section provides detailed instructions on monitoring service events, covering payload structures and demonstrating typical use cases through examples.

# Authentication and Authorization

Access to the `Monetization` service's events is facilitated through the project's Kafka server, which is not accessible to the public. Subscription to a Kafka topic requires being on the same network and possessing valid Kafka user credentials. This document presupposes that readers have existing access to the Kafka server.

Additionally, the service offers a public subscription option via REST for real-time data management in frontend applications, secured through REST API authentication and authorization mechanisms. To subscribe to service events via the REST API, please consult the Realtime REST API Guide.

# Database Events

Database events are triggered at the database layer, automatically and atomically, in response to any modifications at the data level. These events serve to notify subscribers about the creation, update, or deletion of objects within the database, distinct from any overarching business logic.

Listening to database events is particularly beneficial for those focused on tracking changes at the database level. A typical use case for subscribing to database events is to replicate the data store of one service within another service's scope, ensuring data consistency and syncronization across services.

For example, while a business operation such as "approve membership" might generate a high-level business event like `membership-approved`, the underlying database changes could involve multiple state updates to different entities. These might be published as separate events, such as `dbevent-member-updated` and `dbevent-user-updated`, reflecting the granular changes at the database level.

Such detailed eventing provides a robust foundation for building responsive, data-driven applications, enabling fine-grained observability and reaction to the dynamics of the data landscape. It also facilitates the architectural pattern of event sourcing, where state changes are captured as a sequence of events, allowing for high-fidelity data replication and history replay for analytical or auditing purposes.

## DbEvent articleAccessOrder-created

**Event topic**: `blogit-monetization-service-dbevent-articleaccessorder-created`

This event is triggered upon the creation of a `articleAccessOrder` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "articleId": "ID",
  "price": "Double",
  "currency": "String",
  "status": "Enum",
  "status_": "String",
  "statusUpdateDate": "Date",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent articleAccessOrder-updated

**Event topic**: `blogit-monetization-service-dbevent-articleaccessorder-updated`

Activation of this event follows the update of a `articleAccessOrder` data object. The payload contains the updated information under the `articleAccessOrder` attribute, along with the original data prior to update, labeled as `old_articleAccessOrder`.

**Event payload**:

```json
{
  "old_articleAccessOrder": {
    "id": "ID",
    "_owner": "ID",
    "userId": "ID",
    "articleId": "ID",
    "price": "Double",
    "currency": "String",
    "status": "Enum",
    "status_": "String",
    "statusUpdateDate": "Date",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "articleAccessOrder": {
    "id": "ID",
    "_owner": "ID",
    "userId": "ID",
    "articleId": "ID",
    "price": "Double",
    "currency": "String",
    "status": "Enum",
    "status_": "String",
    "statusUpdateDate": "Date",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent articleAccessOrder-deleted

**Event topic**: `blogit-monetization-service-dbevent-articleaccessorder-deleted`

This event announces the deletion of a `articleAccessOrder` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "articleId": "ID",
  "price": "Double",
  "currency": "String",
  "status": "Enum",
  "status_": "String",
  "statusUpdateDate": "Date",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent earning-created

**Event topic**: `blogit-monetization-service-dbevent-earning-created`

This event is triggered upon the creation of a `earning` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "articleAccessOrderId": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "payoutId": "ID",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent earning-updated

**Event topic**: `blogit-monetization-service-dbevent-earning-updated`

Activation of this event follows the update of a `earning` data object. The payload contains the updated information under the `earning` attribute, along with the original data prior to update, labeled as `old_earning`.

**Event payload**:

```json
{
  "old_earning": {
    "id": "ID",
    "_owner": "ID",
    "articleAccessOrderId": "ID",
    "beneficiaryType": "Enum",
    "beneficiaryType_": "String",
    "beneficiaryId": "ID",
    "amount": "Double",
    "currency": "String",
    "payoutId": "ID",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "earning": {
    "id": "ID",
    "_owner": "ID",
    "articleAccessOrderId": "ID",
    "beneficiaryType": "Enum",
    "beneficiaryType_": "String",
    "beneficiaryId": "ID",
    "amount": "Double",
    "currency": "String",
    "payoutId": "ID",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent earning-deleted

**Event topic**: `blogit-monetization-service-dbevent-earning-deleted`

This event announces the deletion of a `earning` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "articleAccessOrderId": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "payoutId": "ID",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent payout-created

**Event topic**: `blogit-monetization-service-dbevent-payout-created`

This event is triggered upon the creation of a `payout` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "scheduledAt": "Date",
  "stripePayoutId": "String",
  "status": "Enum",
  "status_": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent payout-updated

**Event topic**: `blogit-monetization-service-dbevent-payout-updated`

Activation of this event follows the update of a `payout` data object. The payload contains the updated information under the `payout` attribute, along with the original data prior to update, labeled as `old_payout`.

**Event payload**:

```json
{
  "old_payout": {
    "id": "ID",
    "_owner": "ID",
    "beneficiaryType": "Enum",
    "beneficiaryType_": "String",
    "beneficiaryId": "ID",
    "amount": "Double",
    "currency": "String",
    "scheduledAt": "Date",
    "stripePayoutId": "String",
    "status": "Enum",
    "status_": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "payout": {
    "id": "ID",
    "_owner": "ID",
    "beneficiaryType": "Enum",
    "beneficiaryType_": "String",
    "beneficiaryId": "ID",
    "amount": "Double",
    "currency": "String",
    "scheduledAt": "Date",
    "stripePayoutId": "String",
    "status": "Enum",
    "status_": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent payout-deleted

**Event topic**: `blogit-monetization-service-dbevent-payout-deleted`

This event announces the deletion of a `payout` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "scheduledAt": "Date",
  "stripePayoutId": "String",
  "status": "Enum",
  "status_": "String",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent monetizationLedger-created

**Event topic**: `blogit-monetization-service-dbevent-monetizationledger-created`

This event is triggered upon the creation of a `monetizationLedger` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "eventType": "Enum",
  "eventType_": "String",
  "mainObjectType": "Enum",
  "mainObjectType_": "String",
  "mainObjectId": "ID",
  "userId": "ID",
  "amount": "Double",
  "currency": "String",
  "description": "String",
  "stripeEventId": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent monetizationLedger-updated

**Event topic**: `blogit-monetization-service-dbevent-monetizationledger-updated`

Activation of this event follows the update of a `monetizationLedger` data object. The payload contains the updated information under the `monetizationLedger` attribute, along with the original data prior to update, labeled as `old_monetizationLedger`.

**Event payload**:

```json
{
  "old_monetizationLedger": {
    "id": "ID",
    "_owner": "ID",
    "eventType": "Enum",
    "eventType_": "String",
    "mainObjectType": "Enum",
    "mainObjectType_": "String",
    "mainObjectId": "ID",
    "userId": "ID",
    "amount": "Double",
    "currency": "String",
    "description": "String",
    "stripeEventId": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "monetizationLedger": {
    "id": "ID",
    "_owner": "ID",
    "eventType": "Enum",
    "eventType_": "String",
    "mainObjectType": "Enum",
    "mainObjectType_": "String",
    "mainObjectId": "ID",
    "userId": "ID",
    "amount": "Double",
    "currency": "String",
    "description": "String",
    "stripeEventId": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent monetizationLedger-deleted

**Event topic**: `blogit-monetization-service-dbevent-monetizationledger-deleted`

This event announces the deletion of a `monetizationLedger` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "eventType": "Enum",
  "eventType_": "String",
  "mainObjectType": "Enum",
  "mainObjectType_": "String",
  "mainObjectId": "ID",
  "userId": "ID",
  "amount": "Double",
  "currency": "String",
  "description": "String",
  "stripeEventId": "String",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent articleAccessOrderPayment-created

**Event topic**: `blogit-monetization-service-dbevent-articleaccessorderpayment-created`

This event is triggered upon the creation of a `articleAccessOrderPayment` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "ownerId": "ID",
  "orderId": "ID",
  "paymentId": "String",
  "paymentStatus": "String",
  "statusLiteral": "String",
  "redirectUrl": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent articleAccessOrderPayment-updated

**Event topic**: `blogit-monetization-service-dbevent-articleaccessorderpayment-updated`

Activation of this event follows the update of a `articleAccessOrderPayment` data object. The payload contains the updated information under the `articleAccessOrderPayment` attribute, along with the original data prior to update, labeled as `old_articleAccessOrderPayment`.

**Event payload**:

```json
{
  "old_articleAccessOrderPayment": {
    "id": "ID",
    "_owner": "ID",
    "ownerId": "ID",
    "orderId": "ID",
    "paymentId": "String",
    "paymentStatus": "String",
    "statusLiteral": "String",
    "redirectUrl": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "articleAccessOrderPayment": {
    "id": "ID",
    "_owner": "ID",
    "ownerId": "ID",
    "orderId": "ID",
    "paymentId": "String",
    "paymentStatus": "String",
    "statusLiteral": "String",
    "redirectUrl": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent articleAccessOrderPayment-deleted

**Event topic**: `blogit-monetization-service-dbevent-articleaccessorderpayment-deleted`

This event announces the deletion of a `articleAccessOrderPayment` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "ownerId": "ID",
  "orderId": "ID",
  "paymentId": "String",
  "paymentStatus": "String",
  "statusLiteral": "String",
  "redirectUrl": "String",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent paymentCustomer-created

**Event topic**: `blogit-monetization-service-dbevent-paymentcustomer-created`

This event is triggered upon the creation of a `paymentCustomer` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "customerId": "String",
  "platform": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent paymentCustomer-updated

**Event topic**: `blogit-monetization-service-dbevent-paymentcustomer-updated`

Activation of this event follows the update of a `paymentCustomer` data object. The payload contains the updated information under the `paymentCustomer` attribute, along with the original data prior to update, labeled as `old_paymentCustomer`.

**Event payload**:

```json
{
  "old_paymentCustomer": {
    "id": "ID",
    "_owner": "ID",
    "userId": "ID",
    "customerId": "String",
    "platform": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "paymentCustomer": {
    "id": "ID",
    "_owner": "ID",
    "userId": "ID",
    "customerId": "String",
    "platform": "String",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent paymentCustomer-deleted

**Event topic**: `blogit-monetization-service-dbevent-paymentcustomer-deleted`

This event announces the deletion of a `paymentCustomer` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "customerId": "String",
  "platform": "String",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent paymentMethod-created

**Event topic**: `blogit-monetization-service-dbevent-paymentmethod-created`

This event is triggered upon the creation of a `paymentMethod` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "paymentMethodId": "String",
  "userId": "ID",
  "customerId": "String",
  "cardHolderName": "String",
  "cardHolderZip": "String",
  "platform": "String",
  "cardInfo": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent paymentMethod-updated

**Event topic**: `blogit-monetization-service-dbevent-paymentmethod-updated`

Activation of this event follows the update of a `paymentMethod` data object. The payload contains the updated information under the `paymentMethod` attribute, along with the original data prior to update, labeled as `old_paymentMethod`.

**Event payload**:

```json
{
  "old_paymentMethod": {
    "id": "ID",
    "_owner": "ID",
    "paymentMethodId": "String",
    "userId": "ID",
    "customerId": "String",
    "cardHolderName": "String",
    "cardHolderZip": "String",
    "platform": "String",
    "cardInfo": "Object",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "paymentMethod": {
    "id": "ID",
    "_owner": "ID",
    "paymentMethodId": "String",
    "userId": "ID",
    "customerId": "String",
    "cardHolderName": "String",
    "cardHolderZip": "String",
    "platform": "String",
    "cardInfo": "Object",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent paymentMethod-deleted

**Event topic**: `blogit-monetization-service-dbevent-paymentmethod-deleted`

This event announces the deletion of a `paymentMethod` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "paymentMethodId": "String",
  "userId": "ID",
  "customerId": "String",
  "cardHolderName": "String",
  "cardHolderZip": "String",
  "platform": "String",
  "cardInfo": "Object",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

# ElasticSearch Index Events

Within the `Monetization` service, most data objects are mirrored in ElasticSearch indices, ensuring these indices remain syncronized with their database counterparts through creation, updates, and deletions. These indices serve dual purposes: they act as a data source for external services and furnish aggregated data tailored to enhance frontend user experiences. Consequently, an ElasticSearch index might encapsulate data in its original form or aggregate additional information from other data objects.

These aggregations can include both one-to-one and one-to-many relationships not only with database objects within the same service but also across different services. This capability allows developers to access comprehensive, aggregated data efficiently. By subscribing to ElasticSearch index events, developers are notified when an index is updated and can directly obtain the aggregated entity within the event payload, bypassing the need for separate ElasticSearch queries.

It's noteworthy that some services may augment another service's index by appending to the entity’s `extends` object. In such scenarios, an `*-extended` event will contain only the newly added data. Should you require the complete dataset, you would need to retrieve the full ElasticSearch index entity using the provided ID.

This approach to indexing and event handling facilitates a modular, interconnected architecture where services can seamlessly integrate and react to changes, enriching the overall data ecosystem and enabling more dynamic, responsive applications.

## Index Event articleaccessorder-created

**Event topic**: `elastic-index-blogit_articleaccessorder-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "articleId": "ID",
  "price": "Double",
  "currency": "String",
  "status": "Enum",
  "status_": "String",
  "statusUpdateDate": "Date",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event articleaccessorder-updated

**Event topic**: `elastic-index-blogit_articleaccessorder-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "articleId": "ID",
  "price": "Double",
  "currency": "String",
  "status": "Enum",
  "status_": "String",
  "statusUpdateDate": "Date",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event articleaccessorder-deleted

**Event topic**: `elastic-index-blogit_articleaccessorder-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "articleId": "ID",
  "price": "Double",
  "currency": "String",
  "status": "Enum",
  "status_": "String",
  "statusUpdateDate": "Date",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event articleaccessorder-extended

**Event topic**: `elastic-index-blogit_articleaccessorder-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Index Event earning-created

**Event topic**: `elastic-index-blogit_earning-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "articleAccessOrderId": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "payoutId": "ID",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event earning-updated

**Event topic**: `elastic-index-blogit_earning-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "articleAccessOrderId": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "payoutId": "ID",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event earning-deleted

**Event topic**: `elastic-index-blogit_earning-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "articleAccessOrderId": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "payoutId": "ID",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event earning-extended

**Event topic**: `elastic-index-blogit_earning-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Index Event payout-created

**Event topic**: `elastic-index-blogit_payout-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "scheduledAt": "Date",
  "stripePayoutId": "String",
  "status": "Enum",
  "status_": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event payout-updated

**Event topic**: `elastic-index-blogit_payout-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "scheduledAt": "Date",
  "stripePayoutId": "String",
  "status": "Enum",
  "status_": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event payout-deleted

**Event topic**: `elastic-index-blogit_payout-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "beneficiaryType": "Enum",
  "beneficiaryType_": "String",
  "beneficiaryId": "ID",
  "amount": "Double",
  "currency": "String",
  "scheduledAt": "Date",
  "stripePayoutId": "String",
  "status": "Enum",
  "status_": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event payout-extended

**Event topic**: `elastic-index-blogit_payout-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Index Event monetizationledger-created

**Event topic**: `elastic-index-blogit_monetizationledger-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "eventType": "Enum",
  "eventType_": "String",
  "mainObjectType": "Enum",
  "mainObjectType_": "String",
  "mainObjectId": "ID",
  "userId": "ID",
  "amount": "Double",
  "currency": "String",
  "description": "String",
  "stripeEventId": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event monetizationledger-updated

**Event topic**: `elastic-index-blogit_monetizationledger-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "eventType": "Enum",
  "eventType_": "String",
  "mainObjectType": "Enum",
  "mainObjectType_": "String",
  "mainObjectId": "ID",
  "userId": "ID",
  "amount": "Double",
  "currency": "String",
  "description": "String",
  "stripeEventId": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event monetizationledger-deleted

**Event topic**: `elastic-index-blogit_monetizationledger-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "eventType": "Enum",
  "eventType_": "String",
  "mainObjectType": "Enum",
  "mainObjectType_": "String",
  "mainObjectId": "ID",
  "userId": "ID",
  "amount": "Double",
  "currency": "String",
  "description": "String",
  "stripeEventId": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event monetizationledger-extended

**Event topic**: `elastic-index-blogit_monetizationledger-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Index Event articleaccessorderpayment-created

**Event topic**: `elastic-index-blogit_articleaccessorderpayment-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "ownerId": "ID",
  "orderId": "ID",
  "paymentId": "String",
  "paymentStatus": "String",
  "statusLiteral": "String",
  "redirectUrl": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event articleaccessorderpayment-updated

**Event topic**: `elastic-index-blogit_articleaccessorderpayment-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "ownerId": "ID",
  "orderId": "ID",
  "paymentId": "String",
  "paymentStatus": "String",
  "statusLiteral": "String",
  "redirectUrl": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event articleaccessorderpayment-deleted

**Event topic**: `elastic-index-blogit_articleaccessorderpayment-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "ownerId": "ID",
  "orderId": "ID",
  "paymentId": "String",
  "paymentStatus": "String",
  "statusLiteral": "String",
  "redirectUrl": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event articleaccessorderpayment-extended

**Event topic**: `elastic-index-blogit_articleaccessorderpayment-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Index Event paymentcustomer-created

**Event topic**: `elastic-index-blogit_paymentcustomer-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "customerId": "String",
  "platform": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event paymentcustomer-updated

**Event topic**: `elastic-index-blogit_paymentcustomer-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "customerId": "String",
  "platform": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event paymentcustomer-deleted

**Event topic**: `elastic-index-blogit_paymentcustomer-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "userId": "ID",
  "customerId": "String",
  "platform": "String",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event paymentcustomer-extended

**Event topic**: `elastic-index-blogit_paymentcustomer-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Index Event paymentmethod-created

**Event topic**: `elastic-index-blogit_paymentmethod-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "paymentMethodId": "String",
  "userId": "ID",
  "customerId": "String",
  "cardHolderName": "String",
  "cardHolderZip": "String",
  "platform": "String",
  "cardInfo": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event paymentmethod-updated

**Event topic**: `elastic-index-blogit_paymentmethod-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "paymentMethodId": "String",
  "userId": "ID",
  "customerId": "String",
  "cardHolderName": "String",
  "cardHolderZip": "String",
  "platform": "String",
  "cardInfo": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event paymentmethod-deleted

**Event topic**: `elastic-index-blogit_paymentmethod-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "paymentMethodId": "String",
  "userId": "ID",
  "customerId": "String",
  "cardHolderName": "String",
  "cardHolderZip": "String",
  "platform": "String",
  "cardInfo": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event paymentmethod-extended

**Event topic**: `elastic-index-blogit_paymentmethod-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Route Event articleaccessorder-created

**Event topic** : `blogit-monetization-service-articleaccessorder-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-updated

**Event topic** : `blogit-monetization-service-articleaccessorder-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutstartked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutstartked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutcompleted

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutcompleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event articleaccessorder-checkoutrefreshked

**Event topic** : `blogit-monetization-service-articleaccessorder-checkoutrefreshked`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrder` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrder`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-created

**Event topic** : `blogit-monetization-service-earning-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event earning-updated

**Event topic** : `blogit-monetization-service-earning-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `earning` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`earning`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-created

**Event topic** : `blogit-monetization-service-payout-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payout-updated

**Event topic** : `blogit-monetization-service-payout-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `payout` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`payout`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event monetizationledger-created

**Event topic** : `blogit-monetization-service-monetizationledger-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `monetizationLedger` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`monetizationLedger`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-retrived

**Event topic** : `blogit-monetization-service-payment-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbyorderid-retrived

**Event topic** : `blogit-monetization-service-paymentbyorderid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event paymentbypaymentid-retrived

**Event topic** : `blogit-monetization-service-paymentbypaymentid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-created

**Event topic** : `blogit-monetization-service-payment-created`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-updated

**Event topic** : `blogit-monetization-service-payment-updated`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payments-listed

**Event topic** : `blogit-monetization-service-payments-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayments` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayments`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event payment-deleted

**Event topic** : `blogit-monetization-service-payment-deleted`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `articleAccessOrderPayment` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`articleAccessOrderPayment`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customerbyuserid-retrived

**Event topic** : `blogit-monetization-service-customerbyuserid-retrived`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomer` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomer`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event customers-listed

**Event topic** : `blogit-monetization-service-customers-listed`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentCustomers` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentCustomers`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

## Route Event listethods-done

**Event topic** : `blogit-monetization-service-listethods-done`

**Event payload**:

The event payload, mirroring the REST API response, is structured as an encapsulated JSON. It includes metadata related to the API as well as the `paymentMethods` data object itself.

The following JSON included in the payload illustrates the fullest representation of the **`paymentMethods`** object. Note, however, that certain properties might be excluded in accordance with the object's inherent logic.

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

# Copyright

All sources, documents and other digital materials are copyright of .

# About Us

For more information please visit our website: .

.
.
