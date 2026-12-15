// Categories and tags on post API responses, in the same `{ id, name, slug }`
// shape /api/posts/search and /api/wallpapers already use, so the mobile app
// reads every post list with one model.
//
// Spread into a Prisma `select`: the relations load in the same findMany
// (one batched query per relation, never one per post).

import type { Prisma } from "@/generated/prisma/client";

/** Tags per post on list endpoints. Posts carry 5-8, the cards show a few. */
export const POST_LIST_TAG_LIMIT = 5;

const taxonomyFields = { id: true, name: true, slug: true } as const;

/** Every category and every tag: for the single-post endpoint. */
export const postTaxonomySelect = {
  categories: { select: taxonomyFields, orderBy: { name: "asc" } },
  tags: { select: taxonomyFields, orderBy: { name: "asc" } },
} satisfies Prisma.PostSelect;

/** Every category and the first few tags: for list endpoints. */
export const postListTaxonomySelect = {
  categories: postTaxonomySelect.categories,
  tags: { ...postTaxonomySelect.tags, take: POST_LIST_TAG_LIMIT },
} satisfies Prisma.PostSelect;
