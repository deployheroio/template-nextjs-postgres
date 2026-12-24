import { ready, sql } from "./db";

export const NAME_MAX = 60;
export const MESSAGE_MAX = 500;
const PAGE_SIZE = 20;
const MAX_PER_MINUTE = 20;

export type Entry = { id: string; name: string; message: string; created_at: Date };

/** The newest entries, or those older than the entry `before`. */
export async function listEntries(before?: string) {
  await ready();
  const rows = await sql<Entry[]>`
    select id, name, message, created_at from entries
    ${before ? sql`where id < ${before}` : sql``}
    order by id desc
    limit ${PAGE_SIZE + 1}`;
  return { entries: rows.slice(0, PAGE_SIZE), more: rows.length > PAGE_SIZE };
}

/** Saves an entry. Returns false when the guestbook got too many in the last minute. */
export async function addEntry(name: string, message: string) {
  await ready();
  return sql.begin(async (tx) => {
    // One writer at a time counts and adds, so many at once cannot pass the limit.
    await tx`select pg_advisory_xact_lock(hashtext('guestbook'))`;
    const rows = await tx`
      insert into entries (name, message)
      select ${name}, ${message}
      where (select count(*) from entries where created_at > now() - interval '1 minute') < ${MAX_PER_MINUTE}
      returning id`;
    return rows.length === 1;
  });
}
