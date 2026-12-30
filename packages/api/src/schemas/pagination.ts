import { z } from "zod"

export const MIN_PAGE = 1
export const DEFAULT_PAGE = MIN_PAGE
export const DEFAULT_LIMIT = 20
export const MAX_PAGE_LIMIT = 100

const pageSchema = z.int().min(MIN_PAGE)
const limitSchema = z.int().min(1).max(MAX_PAGE_LIMIT)
const queryNumber = z.coerce.number<string | number>()
const limitInputSchema = queryNumber.pipe(limitSchema).default(DEFAULT_LIMIT)

export const paginationSchema = z.object({
  page: queryNumber.pipe(pageSchema).default(DEFAULT_PAGE),
  limit: limitInputSchema,
})

export const cursorPaginationSchema = z.object({
  cursor: z.string().nullable().default(null),
  limit: limitInputSchema,
})

export function createPaginationResponseSchema<T>(itemSchema: z.ZodType<T>) {
  return z.object({
    items: z.array(itemSchema),
    page: pageSchema,
    limit: limitSchema,
    totalItems: z.int().nonnegative(),
    totalPages: z.int().nonnegative(),
    hasNextPage: z.boolean(),
    hasPreviousPage: z.boolean(),
  })
}

export function createCursorPaginationResponseSchema<T>(
  itemSchema: z.ZodType<T>
) {
  return z.object({
    items: z.array(itemSchema),
    nextCursor: z.string().nullable(),
    previousCursor: z.string().nullable(),
    totalItems: z.int().nonnegative().optional(),
  })
}

export type PaginationInput = z.infer<typeof paginationSchema>
export type CursorPaginationInput = z.infer<typeof cursorPaginationSchema>
export type PaginationResponse<T> = z.infer<
  ReturnType<typeof createPaginationResponseSchema<T>>
>
export type CursorPaginationResponse<T> = z.infer<
  ReturnType<typeof createCursorPaginationResponseSchema<T>>
>
