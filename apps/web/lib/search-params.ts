import { DEFAULT_LIMIT, DEFAULT_PAGE, paginationSchema } from "@workspace/api"
import { createParser, parseAsString } from "nuqs/server"

// Reuse the API bounds and let nuqs fall back to defaults for invalid URLs.
function paginationNumber(key: "page" | "limit") {
  const schema = paginationSchema.shape[key]
  return createParser({
    parse: (value) => schema.safeParse(value).data ?? null,
    serialize: (value) => String(schema.parse(value)),
  })
}

export const paginationSearchParams = {
  page: paginationNumber("page").withDefault(DEFAULT_PAGE),
  limit: paginationNumber("limit").withDefault(DEFAULT_LIMIT),
}

export const cursorPaginationSearchParams = {
  cursor: parseAsString,
  limit: paginationSearchParams.limit,
}
