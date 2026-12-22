const PAGE_SIZE = 200;

/** Reads a list page by page, until a page is not full. */
export async function readAllPages<T>(
  readPage: (offset: number, limit: number) => Promise<T[]>,
  limit = PAGE_SIZE,
): Promise<T[]> {
  const records: T[] = [];
  let page: T[];

  do {
    page = await readPage(records.length, limit);
    records.push(...page);
  } while (page.length === limit);

  return records;
}
