// Step 1 of "Sign in with GitHub" for the admin editor (/admin).
// Sends the editor to GitHub's login page. Needs GITHUB_CLIENT_ID (see docs/HANDOFF.md).
import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = ({ url, redirect }) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return new Response('Admin sign-in is not set up yet: GITHUB_CLIENT_ID is missing. See docs/HANDOFF.md.', { status: 500 });
  }
  const state = crypto.randomUUID();
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${url.origin}/api/callback`,
    scope: url.searchParams.get('scope') || 'repo',
    state,
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: `https://github.com/login/oauth/authorize?${params}`,
      'Set-Cookie': `cms_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
    },
  });
};
