# Service Design Specification - Object Design for payout

**blogit-monetization-service** documentation

## Document Overview

This document outlines the object design for the `payout` model in our application. It includes details about the model's attributes, relationships, and any specific validation or business logic that applies.

## payout Data Object

### Object Overview

**Description:** Represents a scheduled or completed payout to an author or domain. Holds amount, beneficiary, status, and Stripe payout identifiers.

This object represents a core data structure within the service and acts as the blueprint for database interaction, API generation, and business logic enforcement.
It is defined using the `ObjectSettings` pattern, which governs its behavior, access control, caching strategy, and integration points with other systems such as Stripe and Redis.

### Core Configuration

- **Soft Delete:** Enabled — Determines whether records are marked inactive (`isActive = false`) instead of being physically deleted.
- **Public Access:** No — If enabled, anonymous users may access this object’s data depending on route-level rules.

### Composite Indexes

- **unique_payout_per_beneficiary_scheduledAt**: [beneficiaryType, beneficiaryId, scheduledAt]
  This composite index is defined to optimize query performance for complex queries involving multiple fields.

The index also defines a conflict resolution strategy for duplicate key violations.

When a new record would violate this composite index, the following action will be taken:

**On Duplicate**: `throwError`

An error will be thrown, preventing the insertion of conflicting data.

### Properties Schema

| Property          | Type   | Required | Description                                                                                       |
| ----------------- | ------ | -------- | ------------------------------------------------------------------------------------------------- |
| `beneficiaryType` | Enum   | Yes      | Beneficiary of this payout: 0=author, 1=domain.                                                   |
| `beneficiaryId`   | ID     | Yes      | ID of author (user) or domain being paid out.                                                     |
| `amount`          | Double | Yes      | Total amount to be paid out in this payout batch.                                                 |
| `currency`        | String | Yes      | Payout currency code.                                                                             |
| `scheduledAt`     | Date   | Yes      | When this payout is scheduled (for reporting and concurrency control).                            |
| `stripePayoutId`  | String | No       | Stripe payout identifier (if known). Used for payout verification/reconciliation.                 |
| `status`          | Enum   | Yes      | Payout process status: 0=scheduled, 1=processing, 2=completed, 3=failed, 4=suspended, 5=canceled. |

- Required properties are mandatory for creating objects and must be provided in the request body if no default value is set.

### Default Values

Default values are automatically assigned to properties when a new object is created, if no value is provided in the request body.
Since default values are applied on db level, they should be literal values, not expressions.If you want to use expressions, you can use transposed parameters in any crud route to set default values dynamically.

- **currency**: usd

### Constant Properties

`beneficiaryType` `beneficiaryId` `currency` `scheduledAt`

Constant properties are defined to be immutable after creation, meaning they cannot be updated or changed once set. They are typically used for properties that should remain constant throughout the object's lifecycle.
A property is set to be constant if the `Allow Update` option is set to `false`.

### Auto Update Properties

`amount` `stripePayoutId` `status`

An update crud route created with the option `Auto Params` enabled will automatically update these properties with the provided values in the request body.
If you want to update any property in your own business logic not by user input, you can set the `Allow Auto Update` option to false.
These properties will be added to the update route's body parameters and can be updated by the user if any value is provided in the request body.

### Enum Properties

Enum properties are defined with a set of allowed values, ensuring that only valid options can be assigned to them.
The enum options value will be stored as strings in the database,
but when a data object is created an addtional property with the same name plus an idx suffix will be created, which will hold the index of the selected enum option.
You can use the index property to sort by the enum value or when your enum options represent a sequence of values.

- **beneficiaryType**: [author, domain]

- **status**: [scheduled, processing, completed, failed, suspended, canceled]

### Elastic Search Indexing

`beneficiaryType` `beneficiaryId` `scheduledAt` `status`

Properties that are indexed in Elastic Search will be searchable via the Elastic Search API.
While all properties are stored in the elastic search index of the data object, only those marked for Elastic Search indexing will be available for search queries.

### Database Indexing

`beneficiaryType` `beneficiaryId` `scheduledAt` `status`

Properties that are indexed in the database will be optimized for query performance, allowing for faster data retrieval.
Make a property indexed in the database if you want to use it frequently in query filters or sorting.

### Filter Properties

`beneficiaryType` `beneficiaryId` `status`

Filter properties are used to define parameters that can be used in query filters, allowing for dynamic data retrieval based on user input or predefined criteria.
These properties are automatically mapped as route parameters in the listing CRUD routes that have "Auto Params" enabled.

- **beneficiaryType**: Enum has a filter named `beneficiaryType`

- **beneficiaryId**: ID has a filter named `beneficiaryId`

- **status**: Enum has a filter named `status`
