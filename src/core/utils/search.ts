export const normalizeSearch = (query: string) => query.trim().toLowerCase();

/** `term` must already be normalized with normalizeSearch. */
export const matchesSearch = (
  term: string,
  values: Array<string | null | undefined>,
) => values.some((value) => value?.toLowerCase().includes(term));
