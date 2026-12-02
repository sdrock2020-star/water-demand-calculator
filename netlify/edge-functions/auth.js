export default async (request, context) => {
  const url = new URL(request.url);

  // Let Netlify Functions (like HydroAI smartbot) run normally
  if (url.pathname.startsWith("/.netlify/functions/")) {
    return context.next();
  }

  const authHeader = request.headers.get("authorization");
  const expectedUser = Netlify.env.get("DASHBOARD_USER") || "iiwm";
  const expectedPass = Netlify.env.get("DASHBOARD_PASS") || "reward2026";
  const expectedToken = "Basic " + btoa(`${expectedUser}:${expectedPass}`);

  if (authHeader === expectedToken) {
    return context.next();
  }

  return new Response("Authentication required for ICAR-IIWM REWARD Water Budget Dashboard.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="ICAR-IIWM REWARD Dashboard"',
      "Content-Type": "text/plain"
    }
  });
};

export const config = {
  path: "/*"
};
