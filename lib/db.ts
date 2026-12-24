import postgres from "postgres";

// Nothing connects before the first query, so a build needs no database.
export const sql = postgres(process.env.DATABASE_URL ?? "", {
  max: 5,
  idle_timeout: 60,
  connect_timeout: 10,
  onnotice: () => {},
});

let tables: Promise<void> | undefined;

/** Creates the table on the first call. Every query waits for it. */
export function ready() {
  tables ??= createTables().catch((error) => {
    tables = undefined; // Try again on the next request.
    throw error;
  });
  return tables;
}

async function createTables() {
  await sql.begin(async (tx) => {
    // Several instances may start at once; the lock lets one of them create the table.
    await tx`select pg_advisory_xact_lock(hashtext('guestbook'))`;
    await tx`
      create table if not exists entries (
        id bigint generated always as identity primary key,
        name text not null check (char_length(name) between 1 and 60),
        message text not null check (char_length(message) between 1 and 500),
        created_at timestamptz not null default now()
      )`;
    await tx`create index if not exists entries_created_at on entries (created_at)`;
  });
}
