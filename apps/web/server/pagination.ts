import "server-only"

import { MIN_PAGE, type PaginationResponse } from "@workspace/api"

export function createPaginationResponse<T>({
  items,
  page,
  limit,
  totalItems,
}: Pick<
  PaginationResponse<T>,
  "items" | "page" | "limit" | "totalItems"
>): PaginationResponse<T> {
  const totalPages = Math.ceil(totalItems / limit)
  return {
    items,
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > MIN_PAGE,
  }
}
