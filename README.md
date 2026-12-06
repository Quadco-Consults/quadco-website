# Quadco Consults website

Marketing site for Quadco Consults Limited, built with Next.js (App Router), Tailwind CSS v4, shadcn/ui, framer-motion and MDX.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Content

- Company details, services, projects, team, partners: `src/data/*.ts`
- Site URL and social links: `src/config/site.ts`
- Blog posts: `content/blog/*.mdx` (front-matter `title` becomes the page heading, so don't repeat it as `# Title` in the body)

## Contact form

The form posts to `src/app/api/contact/route.ts`, which emails each inquiry via [Resend](https://resend.com).
Copy `.env.example` to `.env.local` (and set the same variables on your host):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox(es) that receive inquiries, comma-separated |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |

Without these, development logs submissions to the terminal. In production the form shows an error that asks visitors to email or call directly.
