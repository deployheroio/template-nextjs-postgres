"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main>
      <header>
        <h1>The guestbook is not available</h1>
        <p>The server could not read the entries. The service's log says why.</p>
      </header>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
