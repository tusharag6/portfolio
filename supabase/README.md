# Revision sync (optional)

The `/study-x7k2` page works without any of this — progress then lives in the browser only.
To sync progress between devices, point it at a free Supabase project:

1. Create a project at <https://supabase.com>.
2. **SQL Editor** → paste and run [`schema.sql`](./schema.sql).
3. **Authentication → Users → Add user**: create your own email + password (tick "Auto confirm").
4. **Authentication → Sign In / Providers → Email**: turn **off** "Allow new users to sign up",
   so only the account you just made can ever sign in.
5. **Project Settings → API**: copy the project URL and the `anon` / publishable key into
   `.env.local` (and into your host's environment variables):

   ```
   SUPABASE_URL=https://<project>.supabase.co
   SUPABASE_ANON_KEY=<anon or publishable key>
   ```

6. Restart `pnpm dev`, open the page, expand **Data & sync** at the bottom, and sign in.

The names deliberately have no `NEXT_PUBLIC_` prefix (Vercel warns about that prefix on keys). The
page reads them on the server and passes them to the browser as props, because the browser has to
call Supabase directly. They are set at build time, so redeploy after changing them.

The anon key is designed to be public; what protects your data is row-level security
(see `schema.sql`) plus signups being disabled.
