# Going live on macinato.dk

Four steps. Each one needs you to be signed in, which is why they aren't
already done — run them from this folder.

```
/Users/milogaarde/Desktop/Macinato hjemmeside
```

---

## 1 — Push to GitHub

**The short way.** Sign in once, then run the script — it creates the repo and
pushes in one go:

```bash
gh auth login --web --git-protocol https
./scripts/push-to-github.sh
```

The script refuses to run on a dirty tree or without auth, so it cannot push
something you haven't tested.

**The manual way.** Create an **empty public repo named `macinato`** at
https://github.com/new — no README, no .gitignore, no licence (the repo
already has all three).

Then:

```bash
git remote add origin https://github.com/YOUR-USERNAME/macinato.git && git push -u origin main
```

Git will prompt for your GitHub username and a **personal access token** as the
password (not your account password — GitHub stopped accepting those). Create
one at https://github.com/settings/tokens with the `repo` scope. macOS keychain
will remember it after the first push.

The repo is ~13 MB because the journey media is committed. That is well within
GitHub's limits.

---

## 2 — Deploy on Vercel

Go to https://vercel.com/new, import the `macinato` repo, and press **Deploy**.
Vercel detects Next.js on its own — accept every default. `vercel.json` already
sets the region, caching and security headers.

Before the first deploy finishes, add the environment variables under
**Settings → Environment Variables** (apply each to Production, Preview and
Development):

| Name                   | Value                                      |
| ---------------------- | ------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | `https://macinato.dk`                      |
| `CONTACT_TO_EMAIL`     | `milogaarde@gmail.com`                     |
| `CONTACT_FROM_EMAIL`   | `onboarding@resend.dev` (change in step 4) |
| `RESEND_API_KEY`       | leave unset for now — see step 4           |

You'll get a working `macinato.vercel.app` URL. **Check it before pointing the
domain at it.**

---

## 3 — Point macinato.dk at it

In Vercel: **Project → Settings → Domains → Add**, enter `macinato.dk`, and add
`www.macinato.dk` too. Vercel will then show you the exact DNS records it wants.

Go to whoever you registered macinato.dk with (One.com, DanDomain, Simply,
GratisDNS…) and add those records. They are normally:

| Type    | Name  | Value                  |
| ------- | ----- | ---------------------- |
| `A`     | `@`   | `76.76.21.21`          |
| `CNAME` | `www` | `cname.vercel-dns.com` |

**Use the values Vercel shows you, not the ones above** — Vercel changes them
occasionally and the dashboard is authoritative.

DNS takes anywhere from ten minutes to a few hours. Vercel issues the HTTPS
certificate automatically once the records resolve; you don't have to do
anything for SSL.

If your registrar won't let you set an `A` record on the apex, use their
"web forwarding"/ALIAS option to `cname.vercel-dns.com` instead, or move the
nameservers to Vercel.

---

## 4 — Turn on the booking form

Until this is done the form works and shows the thank-you state, but enquiries
only go to the Vercel server log — **nothing reaches your inbox.**

1. Sign up at https://resend.com and create an API key at
   https://resend.com/api-keys.
2. In Vercel, add `RESEND_API_KEY` with that value.
3. Add and verify `macinato.dk` at https://resend.com/domains — this means
   adding a few more DNS records at your registrar.
4. Once verified, change `CONTACT_FROM_EMAIL` to `web@macinato.dk`.
5. **Redeploy** (Vercel → Deployments → ⋯ → Redeploy). Environment variable
   changes don't apply to an existing build.

Resend will not send _from_ a gmail.com address, which is why
`CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` have to differ. Until step 3 is
done, `onboarding@resend.dev` works as the sender.

Then send yourself a test enquiry from https://macinato.dk/kontakt.

---

## Before you announce it

The business details in [`content/site.ts`](content/site.ts) are placeholders I
invented, and some of them are in the structured data Google reads:

- address — `Kigkurren 8, 2300 København S`
- phone — `+45 31 42 88 07`
- Instagram — `@macinato.dk`
- all twelve partner names on `/partnere`

The CVR is real (`46 10 46 76`, in the JSON-LD as `DK46104676`). The rest above
are still invented, and the address is in the structured data Google reads.

---

## Afterwards

Every push to `main` redeploys automatically. The GitHub Actions workflow runs
format, lint, typecheck and build on every push, so a broken commit fails
visibly before Vercel ships it.
