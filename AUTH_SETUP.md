# MegaClick account system — setup checklist

This guide is for the new account and application area only. The public homepage, demo, coming-soon pages, existing forms, and existing database tables are not part of this setup.

## 1. Supabase project URL and browser key

In Vercel, open the existing MegaClick project and verify that these environment variables are present for the deployment environments you use:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The code still accepts the existing `NEXT_PUBLIC_SUPABASE_ANON_KEY` as a backward-compatible fallback. Do not put a Supabase `service_role` or secret key in any `NEXT_PUBLIC_*` variable, in the repository, or in browser code.

The existing project is:
- Supabase project ref: `ksfiajpjzntlcouomkxb`
- Project URL: `https://ksfiajpjzntlcouomkxb.supabase.co`

## 2. Auth URL configuration

In Supabase Dashboard → Authentication → URL Configuration:

- Set the Site URL to the production website URL you intend to use.
- Add the production auth redirect path: `https://YOUR_DOMAIN/**`
- Add local development: `http://localhost:3000/**`
- Add the Vercel preview domain pattern only if you actively use preview deployments. Prefer the narrowest pattern possible.

The callback path used by the app is `/[language]/auth/callback`, and the password recovery path is `/[language]/reset-password`.

## 3. Email/password authentication

In Supabase Dashboard → Authentication → Providers:

- Keep Email enabled.
- Keep email confirmations enabled. Do not disable confirmation to get around mail-delivery problems.
- Keep password-based sign-in enabled.

The app sends users to the quiz library after successful login, and shows a confirmation message after sign-up when email confirmation is required.

## 4. Google sign-in

In Google Cloud Console:

1. Create or select a Google Cloud project.
2. Configure the OAuth consent screen.
3. Create an OAuth Client ID of type **Web application**.
4. Copy the exact callback URL shown in the Supabase Google provider setup and add it as an **Authorized redirect URI** in Google Cloud.
5. In Supabase Dashboard → Authentication → Providers → Google, enable Google and paste the Client ID and Client Secret.

For this Supabase project, the callback URL should be:
`https://ksfiajpjzntlcouomkxb.supabase.co/auth/v1/callback`

Keep the Google Client Secret in the Supabase dashboard only. Never add it to GitHub or a `NEXT_PUBLIC_*` environment variable.

## 5. Cloudflare Turnstile CAPTCHA

The account screens support Turnstile when a site key is configured. Email/password and password-reset requests pass the token to Supabase Auth. The Google OAuth button uses a server-side verification route first because Supabase's OAuth redirect call does not accept a CAPTCHA token.

1. In Cloudflare Dashboard → Turnstile, create a widget.
2. Add your production hostname and `localhost` to its allowed hostnames. Add the Vercel preview hostname(s) only if you plan to test preview deployments.
3. Copy the **Site Key** and **Secret Key**.
4. In Vercel, set both:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — public Site Key used by the browser widget.
   - `TURNSTILE_SECRET_KEY` — Secret Key used only by the server-side Google OAuth verification route.
5. In Supabase Dashboard → Authentication → Bot and Abuse Protection, enable CAPTCHA, select **Cloudflare Turnstile**, and paste the **same Secret Key**.

Never place the Turnstile Secret Key in a `NEXT_PUBLIC_*` variable, commit it to GitHub, or send it in chat.

Until both Vercel keys and the Supabase CAPTCHA secret are configured, leave the Supabase CAPTCHA toggle disabled. Otherwise email Auth requests will be rejected because the app cannot provide a valid challenge token.

## 6. Block disposable email domains

The additive SQL setup is in:

`supabase/auth/INSTALL_DISPOSABLE_EMAIL_HOOK.sql`

After reviewing it, run it once in Supabase Dashboard → SQL Editor. It creates one dedicated schema and one Auth Hook function. It does not alter or delete existing public tables or functions.

Then open Supabase Dashboard → Authentication → Hooks, enable **Before User Created**, and configure this Postgres function:

`pg-functions://postgres/megaclick_auth/block_disposable_email_domains`

The function must be executable by `supabase_auth_admin`; the SQL script grants only the required schema usage and function execution to that role.

The included list covers common temporary-email providers. No static blocklist can catch every disposable domain, so it should be maintained as abuse patterns change. The hook runs before a new account is created, including new accounts created through social sign-in.

## 7. Email delivery for confirmation and password reset

Supabase's built-in email sender is for testing only: it currently sends at most 2 messages per hour and only to pre-authorized project-team addresses. It is not suitable for public registration.

A free starting option is Resend Free: currently 3,000 emails/month with a 100-email/day limit. Brevo Free is another option with 300 emails/day, but adds Brevo branding to free-plan emails. Check each provider's current terms before activating it.

After selecting a provider:

1. Verify a sending domain you control and publish the SPF/DKIM records the provider supplies.
2. Copy the SMTP host, port, username, and SMTP password from that provider.
3. Enter those values in Supabase Dashboard → Authentication → SMTP Settings.
4. Set a sender address on the verified domain, such as `no-reply@YOUR_DOMAIN`.
5. Send a test signup and password-reset email before opening registration to the public.

Do not add a payment method or enable paid overages. Keep the provider on its free plan and stop sending when its free quota is reached.

## 8. Final checks before public launch

- Verify sign-up, email confirmation, sign-in, Google sign-in, sign-out, and password reset.
- Verify that an unauthenticated visitor cannot open `/[language]/library`.
- Verify Hebrew and Arabic right-to-left rendering and a sample from each language family.
- Check the 20 supported language routes.
- Confirm CAPTCHA and disposable-domain rejection in Supabase itself, not just in the browser.
- Review the email templates and sender identity.
- Only after the account flow is verified should links be added from the existing homepage.

No settings or database changes are performed by this document. They are manual deployment tasks.
