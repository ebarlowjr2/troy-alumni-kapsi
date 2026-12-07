// Step 2 of "Sign in with GitHub" for the admin editor (/admin).
// Swaps GitHub's one-time code for an access token and hands it back to the editor window
// using the message format Decap/Sveltia CMS expect. Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET.
import type { APIRoute } from 'astro';

export const prerender = false;

const page = (status: 'success' | 'error', content: object, origin: string) => {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  return new Response(
    `<!doctype html><html><body><p>${status === 'success' ? 'Signed in. You can close this window.' : 'Sign-in failed. Close this window and try again.'}</p>
<script>
(function () {
  var origin = ${JSON.stringify(origin)};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(${JSON.stringify(message)}, origin);
    window.removeEventListener('message', receive);
  }
  window.addEventListener('message', receive, false);
  if (window.opener) window.opener.postMessage('authorizing:github', origin);
})();
</script></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': 'cms_oauth_state=; Path=/api; Max-Age=0' } },
  );
};

export const GET: APIRoute = async ({ url, cookies }) => {
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expected = cookies.get('cms_oauth_state')?.value;
  if (!code || !state || state !== expected) {
    return page('error', { message: 'Invalid sign-in request. Please try again.' }, url.origin);
  }
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.access_token) {
    return page('error', { message: data.error_description || 'GitHub did not return a token.' }, url.origin);
  }
  return page('success', { token: data.access_token, provider: 'github' }, url.origin);
};
