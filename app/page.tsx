import Link from "next/link";
import { connection } from "next/server";
import { listEntries, MESSAGE_MAX, NAME_MAX } from "@/lib/entries";
import { SignForm } from "./sign-form";

type Props = { searchParams: Promise<{ before?: string | string[] }> };

const day = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

export default async function Guestbook({ searchParams }: Props) {
  await connection(); // Render for every request, never at build time.
  const { before } = await searchParams;
  const cursor = typeof before === "string" && /^\d{1,18}$/.test(before) ? before : undefined;
  const { entries, more } = await listEntries(cursor);

  return (
    <main>
      <header>
        <h1>Guestbook</h1>
        <p>Leave your name and a message. Everyone who opens this page can read it.</p>
      </header>

      <SignForm nameMax={NAME_MAX} messageMax={MESSAGE_MAX} />

      <section aria-label="Entries">
        {entries.length === 0 && (
          <p className="empty">{cursor ? "There are no older entries." : "Nobody has signed yet. Be the first."}</p>
        )}
        <ol>
          {entries.map((entry) => (
            <li key={entry.id}>
              <p className="message">{entry.message}</p>
              <p className="by">
                <strong>{entry.name}</strong>
                <time dateTime={entry.created_at.toISOString()}>{day.format(entry.created_at)}</time>
              </p>
            </li>
          ))}
        </ol>
        <nav>
          {cursor && <Link href="/">Newest entries</Link>}
          {more && <Link href={`/?before=${entries.at(-1)?.id}`}>Older entries</Link>}
        </nav>
      </section>
    </main>
  );
}
