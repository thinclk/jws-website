import { verifyToken } from "../auth.js";
import { validateAdminSession } from "../modules/auth/auth.repository.js";

export async function readJsonBody(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function extractToken(request) {
  const authorization = request.headers.authorization || "";
  return authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
}

export async function getAuthenticatedUser(request) {
  const token = extractToken(request);
  const payload = verifyToken(token);
  if (!payload) {
    return null;
  }

  const valid = await validateAdminSession(payload.sub, token);
  return valid ? payload : null;
}

export async function buildRequestContext(request) {
  const url = new URL(request.url || "/", `http://${request.headers.host}`);
  const body = ["POST", "PUT", "PATCH"].includes(request.method)
    ? await readJsonBody(request)
    : {};

  return {
    request,
    method: request.method,
    url,
    pathname: url.pathname,
    searchParams: url.searchParams,
    body,
    params: {},
    authUser: null,
  };
}
