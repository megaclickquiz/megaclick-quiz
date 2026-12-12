# MegaClick Auth email and pre-launch hardening

## Email sending: recommended no-commitment setup

Supabase's built-in sender is suitable for development only: it is restricted to team-approved recipient addresses and currently allows two messages per hour for the whole project. Custom SMTP works on the Supabase Free plan; after enabling it in the Dashboard, Supabase documents a default Auth email rate limit of 30 per hour. [Supabase SMTP guide](https://supabase.com/docs/guides/auth/auth-smtp)

**Recommended provider:** [Resend](https://resend.com/). Its current Free plan includes 3,000 emails per month, 100 per day, and up to three domains at $0/month. It is a quota, not an unlimited plan; sending stops or is restricted after the quota is reached. [Resend pricing](https://resend.com/pricing)

Resend requires a domain that you control and can verify in DNS. The Vercel project currently has only `.vercel.app` domains connected. A `.vercel.app` hostname is not a domain you control in DNS, so it cannot be used as the verified sender domain. If you already own a domain, you can use a subdomain such as `auth.example.com` for email without moving your website to it. If you do not own a domain yet, that is the only prerequisite that may require a separate purchase; do not buy anything until you decide which domain MegaClick will use long term.

### 1. Verify a sender domain in Resend

1. Create a Resend account on the Free plan.
2. Add a subdomain you control, for example `auth.<your-domain>`.
3. Copy the exact DNS records shown by Resend into your domain's DNS provider. Add the SPF and DKIM records exactly as shown; add a DMARC TXT record for the same sending domain. Do not copy example values from this repository: DNS values are unique to your Resend account.
4. Wait until Resend marks the domain as verified.
5. Create an API key with **Sending access** only. Save it in a password manager; never commit it, paste it into GitHub, or put it in frontend code.

Suggested sender:
- From name: `MegaClick`
- From address: `no-reply@auth.<your-domain>`

### 2. Configure Supabase custom SMTP

In Supabase Dashboard for project `megaclick-quiz`, open **Authentication → SMTP Settings** and enable custom SMTP.

| Setting | Value |
|---|---|
| Sender name | `MegaClick` |
| Sender email | `no-reply@auth.<your-domain>` |
| Host | `smtp.resend.com` |
| Port | `465` (implicit TLS) |
| Username | `resend` |
| Password | Your Resend API key |

These are Resend's documented SMTP credentials. [Resend SMTP settings](https://resend.com/changelog/smtp-service)

The SMTP password belongs only in the Supabase Dashboard. It is not a Vercel environment variable and must not be stored in this repository.

Keep **Confirm email enabled** and **Autoconfirm disabled**. The application is built around verified email accounts. Do not enable public registration without email confirmation.

### 3. Configure Supabase redirect URLs

In **Authentication → URL Configuration**:

- Site URL: `https://megaclick-quiz.vercel.app`
- Redirect URL allow list: `https://megaclick-quiz.vercel.app/**`
- Development only: `http://localhost:3000/**`

If you later attach an owned production domain, add its exact URL pattern and make it the Site URL. Add only the exact preview hostnames needed for testing; do not use a broad wildcard for all `*.vercel.app` sites.

The application exchanges the PKCE authorization code in `app/[lang]/auth/callback/route.ts` before redirecting into the library or password-reset page. Signup, resend confirmation, Google OAuth, and password recovery all use this callback.

### 4. Add the email templates

In **Authentication → Email Templates**:

- For **Confirm signup**, paste `supabase/auth/templates/confirm-signup.html`.
- For **Reset Password**, paste `supabase/auth/templates/reset-password.html`.

Suggested subjects:
- Confirm signup: `Verify your MegaClick email address`
- Reset password: `Reset your MegaClick password`

The HTML bodies localize to all 20 supported languages using `.Data.preferred_language`, which the signup flow stores in user metadata. Supabase supports conditional Go templates and the `{{ .ConfirmationURL }}`, `{{ .SiteURL }}`, and `{{ .Data }}` variables. [Supabase email templates](https://supabase.com/docs/guides/auth/auth-email-templates)

Disable Resend click tracking and open tracking for these authentication emails. Rewriting or scanning one-time authentication links can interfere with confirmation and recovery flows.

### 5. Enable the remaining Auth protections

In **Authentication → Settings / Password Security**:

- Enable leaked-password protection (the Supabase project audit currently reports it disabled).
- Keep email confirmation mandatory.
- Keep CAPTCHA enabled for signup, login, resend, and recovery.
- Review the email rate limit after custom SMTP is enabled. Start conservatively; raise it only when real sign-up traffic requires it.

Do not disable Turnstile to work around a missing key. Production authentication intentionally fails closed if the CAPTCHA configuration is missing.

### 6. Test before public launch

1. Register test accounts at Gmail, Outlook, and one other provider.
2. Confirm each link completes and lands in the correct language's library.
3. Request another confirmation email and verify the resend cooldown and rate-limit message.
4. Test expired/used confirmation links and an invalid reset link.
5. Request a password reset, open the email, set a new password, and sign in.
6. Check Resend's email logs for delivered, bounced, and complained messages; check spam folders before changing DNS policy.
7. Verify SPF, DKIM, and DMARC with the DNS status shown by Resend before increasing sending volume.

## Current hardening included in this branch

- PKCE code exchange happens in a server Route Handler; the next destination is constrained to the same language and origin.
- Password recovery uses the same server-side callback before the reset form loads.
- Resend-confirmation has a short client cooldown and translated rate-limit feedback. Supabase/Resend rate limits remain the authoritative server-side protection.
- Sharing RPCs are public invoker wrappers over private owner-checked functions; share lookups have a per-owner rate cap and quiz-level serialization.
- The quiz timestamp trigger has an empty, fixed search path.
- Marketing signup/survey RPCs and existing homepage tables are intentionally left unchanged. They are public-facing endpoints and need a separate, targeted anti-abuse review so existing homepage forms are not broken.

## Manual steps still required

Sending confirmation mail to arbitrary public addresses cannot be activated until a sender domain is verified and the SMTP credential is entered in Supabase Dashboard. This branch contains no SMTP secret and does not attempt to change Supabase Auth SMTP settings through application code.
