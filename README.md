# Typegoose 13 Ref Filtering Bug Repro

This repository reproduces a TypeScript error in Typegoose 13 (which uses Mongoose 9) when trying to filter by reference fields (`Ref`) using a `string` or `ObjectId`.

## The Problem

When a model has a property defined as `Ref<T>`, attempting to filter using `Model.find({ refField: stringOrObjectId })` throws a TypeScript compilation error, even though Mongoose accepts these values perfectly at runtime.

## Project Structure

- `src/models/User.ts` - Basic User model.
- `src/models/Campaign.ts` - Campaign model with a reference (`Ref`) to `User`.
- `src/index.ts` - Main script demonstrating the type errors.

## Installation

```bash
npm install
```

## Running

Make sure you have MongoDB running at `mongodb://localhost:27017`.

```bash
# To see the TypeScript errors:
npm run build

# To execute (ignoring type errors if necessary):
npm run dev
```

## Bug Demonstration

In `src/index.ts`, the following queries fail type validation:

```typescript
// Type error with string:
// Type 'string' is not assignable to type 'Ref<User>'
const campaignsByString = await CampaignModel.find({ user: userIdAsString });

// Type error with ObjectId:
// Type 'ObjectId' is not assignable to type 'Ref<User>'
const campaignsByObjectId = await CampaignModel.find({ user: userIdAsObjectId });

// Even with the direct ID from a document:
const campaignsByRef = await CampaignModel.find({ user: user._id });
```

## Why This Happens

Typegoose 13 has tightened the types for references. In previous versions, these fields were more permissive. Now, the `Ref<T>` type does not explicitly include `string` or `Types.ObjectId` within Mongoose 9's query definitions, breaking compatibility with standard Mongoose behavior.

## Versions Used

- Typegoose: ^13.0.0
- Mongoose (via Typegoose): ^9.0.0
- TypeScript: ^5.0.0
