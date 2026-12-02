import { BaseApiController } from "../shared/utils/BaseApiController.js";
import { buildRequestContext, getAuthenticatedUser } from "./request.js";

const baseController = new BaseApiController();

function compilePath(path) {
  const keys = [];
  const pattern = path
    .replace(/\/+$/, "")
    .replace(/:([A-Za-z0-9_]+)/g, (_, key) => {
      keys.push(key);
      return "([^/]+)";
    });
  return { keys, regex: new RegExp(`^${pattern || "/"}$`) };
}

export class Router {
  constructor() {
    this.routes = [];
  }

  add(method, path, handler, options = {}) {
    const compiled = compilePath(path);
    this.routes.push({ method, path, handler, options, ...compiled });
  }

  get(path, handler, options = {}) {
    this.add("GET", path, handler, options);
  }

  post(path, handler, options = {}) {
    this.add("POST", path, handler, options);
  }

  put(path, handler, options = {}) {
    this.add("PUT", path, handler, options);
  }

  patch(path, handler, options = {}) {
    this.add("PATCH", path, handler, options);
  }

  delete(path, handler, options = {}) {
    this.add("DELETE", path, handler, options);
  }

  async dispatch(request, response) {
    const context = await buildRequestContext(request);
    const path = context.pathname.replace(/\/+$/, "") || "/";

    for (const route of this.routes) {
      if (route.method !== request.method) {
        continue;
      }
      const match = path.match(route.regex);
      if (!match) {
        continue;
      }

      context.params = Object.fromEntries(route.keys.map((key, index) => [key, match[index + 1]]));

      if (route.options.auth) {
        context.authUser = await getAuthenticatedUser(request);
        if (!context.authUser) {
          baseController.unauthResponse(response);
          return true;
        }
      }

      if (route.options.validator) {
        const errors = route.options.validator.validate(context.body, context);
        if (errors.length > 0) {
          baseController.validationResponse(response, route.options.validator.message, errors);
          return true;
        }
      }

      await route.handler(context, response);
      return true;
    }

    return false;
  }
}
