# Server route

Copy the shape, not the packages. Use what the project already has, and never install one because it appears here.

```ts
// server/api/profile/allergies/[id].delete.ts
import { useDrizzle } from '#server/utils/drizzle';
import { userAllergies } from '#server/database/schema';
import { requireMobileUser } from '#server/utils/auth';

export default defineEventHandler(async (event) => {
  const user = await requireMobileUser(event);
  // ... parse the id, 400 when it is not a number

  const [deleted] = await db
    .delete(userAllergies)
    .where(and(eq(userAllergies.id, allergyId), eq(userAllergies.userId, user.id)))
    .returning();

  if (!deleted) {
    throw normalizeError('Allergy entry not found', 404, StandardResponse.NOT_FOUND);
  }

  return normalizeResponse(deleted, 'Allergy entry deleted successfully');
});
```

- **Order:** who is asking, valid input, the query, not found, the response. Each check throws, so the success path is last and not nested.
- **Ownership:** the owner is in the `where`, so one user cannot reach another's row by its id.
- **No match:** check the returned row. Without that, a delete or update that matched nothing returns 200.
- **Shape:** every route answers through `normalizeResponse` and `normalizeError`, with a code the client can read.

A body, for a PATCH:

```ts
const body = await readValidatedBody(event, data => FirstAidBody.partial().safeParse(data));
if (!body.success) {
  throw normalizeError('Invalid request body', 400, StandardResponse.VALIDATION_ERROR, body.error.format());
}
```

- **Schema:** it lives in the package the client shares, and PATCH uses its `.partial()`.

A list:

```ts
const { page, limit, offset } = await parsePagination(event);
const filter = search ? or(ilike(firstAidDetails.title, `%${search}%`) /* ... */) : undefined;

const total = await db.select({ count: count() }).from(firstAidDetails).where(filter).then(r => r[0]);
const rows = await db.select().from(firstAidDetails).where(filter).limit(limit).offset(offset);
```

- **Filter:** the count and the page share one, or the total and the rows disagree.
- **Limit:** one parser caps it for every list.
- **After an admin write:** record it with `createEventLog`, once the write has succeeded.
