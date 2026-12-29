## Contact forms

The home form and the five-step project form send JSON to `POST /api/contact`. The Node.js route checks the fields and verifies a single-use Cloudflare Turnstile token before submitting plain text through Zoho SMTP. It sends only to `fang@fangs.dev` and sets Reply-To to the visitor. The forms do not send automatic replies or write to a database.

1. Copy `.env.example` to `.env.local` if that file does not exist. Keep the local file out of Git. Set the same variables in the deployment environment.
2. Use the outgoing server shown in [Zoho Mail server settings](https://www.zoho.com/mail/help/zoho-smtp.html). Use the full mailbox address and a dedicated [app-specific password](https://help.zoho.com/portal/en/kb/accounts/manage-your-zoho-account/articles/mfa-application-specific-passwords). The server must allow outbound SMTP on port 465 (implicit TLS) or 587 (STARTTLS).
3. Create a [Managed Turnstile widget](https://dash.cloudflare.com/?to=/:account/turnstile) for `fangs.dev` and `www.fangs.dev`. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` before building. Provide the secret key and SMTP settings to the server at runtime. Only the site key is public.
4. Restart development after edits or rebuild and redeploy. Production accepts the two domains above. Development additionally accepts `localhost` and `127.0.0.1` when added to a separate development widget. Do not deploy test keys.
5. Run `npm test` for mock provider checks. For live verification, submit each form once, check the Zoho inbox and spam folder, then check the reply address. SMTP acceptance alone does not prove inbox delivery.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
