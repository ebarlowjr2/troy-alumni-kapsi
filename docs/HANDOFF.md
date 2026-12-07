# Handoff checklist: moving the site to the chapter's own GitHub and Vercel

> **TODO (parked Dec 7, 2026): GitHub sign-in for the admin editor is not set up yet.**
> `/admin` loads, but "Sign in with GitHub" returns an error until a GitHub OAuth App exists and
> `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` are set in Vercel (steps 3 and 4 below).
> Until then, editors can use "Sign In Using Access Token" with a fine-grained GitHub token
> (Contents: read and write on this repo).

Nothing in this repo is tied to a personal account. The admin editor finds its repository from Vercel's
build variables, and all secrets live in Vercel environment variables. Follow these steps in order.

## 1. Transfer the GitHub repository

1. The chapter creates (or picks) a GitHub account or organization to own the site, e.g. `troyalumnikapsi`.
2. Current owner: GitHub → repo **Settings → General → Danger Zone → Transfer ownership** → enter the new owner.
   (Use transfer, not a fork, so history and redirects carry over.)
3. New owner accepts the transfer.

## 2. Move the Vercel project

Either option works:

- **Transfer**: Vercel → project **Settings → General → Transfer Project** to the chapter's Vercel team, then
  reconnect Git under **Settings → Git** to the transferred repository.
- **Re-import**: in the chapter's Vercel account, **Add New → Project → Import** the transferred repository.
  Keep the defaults (Astro preset, `npm run build`).

Make sure **Settings → Environment Variables → "Automatically expose System Environment Variables"** is on
(it is by default). The editor reads `VERCEL_GIT_REPO_OWNER` / `VERCEL_GIT_REPO_SLUG` from it.

## 3. Create the GitHub sign-in app for the editor (owned by the chapter)

1. Signed in as the new owner: GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**
   (for an organization: Organization **Settings → Developer settings → OAuth Apps**).
   - Application name: `Troy Alumni Website Editor`
   - Homepage URL: `https://troyalumnikapsi.com`
   - Authorization callback URL: `https://troyalumnikapsi.com/api/callback`
     (before the domain moves, use the Vercel address, e.g. `https://<project>.vercel.app/api/callback`)
2. Click **Generate a new client secret**. Copy the Client ID and the secret.

## 4. Set Vercel environment variables (Production)

| Variable | Value | Required |
|---|---|---|
| `GITHUB_CLIENT_ID` | Client ID from step 3 | Yes |
| `GITHUB_CLIENT_SECRET` | Client secret from step 3 | Yes |
| `CMS_GITHUB_REPO` | `owner/repo`, only if the automatic detection is off | No |
| `CMS_GITHUB_BRANCH` | Branch the editor saves to (default `main`) | No |
| `SITE_URL` | Public address, e.g. `https://troyalumnikapsi.com` (used for the sitemap and form redirect) | No |

Then **Deployments → Redeploy** the latest production deployment so the variables take effect.

## 5. Add editor accounts

Each person who edits the site needs a free GitHub account with write access:

1. They create an account at github.com (email + password).
2. Repo owner: repo **Settings → Collaborators (or Teams) → Add people** → role **Write**.
3. They accept the email invitation.
4. They go to `https://troyalumnikapsi.com/admin` (or `/wp-admin`, which redirects there) and click **Sign in with GitHub**.

Remove access the same way when someone leaves.

## 6. Point the domain at Vercel

1. Vercel project → **Settings → Domains** → add `troyalumnikapsi.com` and `www.troyalumnikapsi.com`.
2. At the domain registrar, set the DNS records Vercel shows.
3. Update the OAuth App callback URL (step 3) to `https://troyalumnikapsi.com/api/callback` if it used the Vercel address.
4. Shut down the old WordPress hosting once the new site is confirmed live (it is compromised; don't keep it running).

## 7. Contact form

The contact form sends through formsubmit.co to the email in **Site settings**. After going live, send one
test message; formsubmit.co emails a one-time activation link to that inbox. Click it, and later messages arrive normally.

## 8. Clean up

- Remove the previous owner as a collaborator on GitHub and Vercel if they no longer need access.
- Delete the old OAuth App used during the build (in the previous owner's GitHub developer settings).
