# Minah’s Gold House

Storefront (React + Vite + Tailwind 4) with serverless API routes (`/api/*`) backed by MongoDB. Built for Vercel.

## Deploy on Vercel

1. Push this repo to GitHub and import it in Vercel (framework: Vite, defaults are fine; `vercel.json` is included).
2. In **Project → Settings → Environment Variables** add:

| Variable | Value |
| --- | --- |
| `MONGODB_URI` | Your Atlas connection string, e.g. `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority` |
| `MONGODB_DB` | Optional database name (default `mgh`) |
| `EMAIL_WEBHOOK_URL` | Optional. Customer emails are POSTed here as JSON `{to, subject, html}` (Resend, Postmark, Zapier, …) |
| `EMAIL_WEBHOOK_TOKEN` | Optional bearer token sent with the webhook |

3. In MongoDB Atlas → **Network Access**, allow `0.0.0.0/0` (Vercel functions have no fixed IPs). Use a dedicated database user with read/write access to just this database.
4. Create your admin login (run once, from your computer):

```
npm install
MONGODB_URI="mongodb+srv://..." npm run staff -- you@yourdomain.com "a long password"
```

(PowerShell: `$env:MONGODB_URI="mongodb+srv://..."; npm run staff -- you@yourdomain.com "a long password"`)

Then sign in at `/admin`.

## Local development

```
npm install
# terminal 1 (API):   MONGODB_URI=... npm run dev:api     -> :8080
# terminal 2 (site):  npm run dev                         -> :5173, proxies /api to :8080
```

## Notes

- **Email:** every email is stored in the `outbox` collection and shown in Admin → Email log. Without `EMAIL_WEBHOOK_URL` nothing is delivered.
- **Payments:** none on the site. Customers place an order, then you email them a payment link.
- **Prices:** `src/data/shop.js` is the only catalog. The API imports it and recomputes every total, so browsers can't change prices.
- **Collections:** `orders`, `enquiries`, `subscribers`, `promos`, `staff`, `sessions`, `outbox`, `ratelimits` (indexes are created automatically).
- Fonts load from Google Fonts (see `index.html`).
