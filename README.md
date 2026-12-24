# Next.js guestbook

A public guestbook built with [Next.js](https://nextjs.org) and Postgres. Visitors leave a name and a message; everyone can read them.

## What runs

- One web service: the Next.js server, on the port in `PORT`. `/healthz` answers `ok`.
- One Postgres database, which the service finds in `DATABASE_URL`. The table is created on the first visit.

The page is open to everyone, so a name has at most 60 characters, a message at most 500, and the guestbook takes at most 20 entries a minute. The limits are in `lib/entries.ts` and `lib/db.ts`. To remove an entry, delete its row: `delete from entries where id = 1;`

## Run it locally

You need Docker.

```sh
docker compose up --build
```

Open http://localhost:3000. The entries stay when you stop it; `docker compose down -v` deletes them.

## Deploy it on DeployHero

A database needs a paid plan.

1. Create your own repository from this one with **Use this template**.
2. Open https://console.deployhero.cloud, create a project and pick the repository.
3. Press **Create and deploy** and approve the database. DeployHero creates it and sets `DATABASE_URL`.

Every push to your main branch deploys the new version.

## Licence

MIT
