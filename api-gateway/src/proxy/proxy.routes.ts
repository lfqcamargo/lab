import type { FastifyInstance, FastifyRequest } from "fastify";
import { ProxyService } from "./proxy.service";

interface ProxyRouteOptions {
  proxyService: ProxyService;
}

function createProxyHandler(
  proxyService: ProxyService,
  serviceName: "users" | "products",
  prefix: string,
) {
  return async (request: FastifyRequest, reply: any) => {
    const path = request.url.replace(prefix, "") || "/";
    const response = await proxyService.proxyRequest(
      serviceName,
      request.method,
      path,
      request.body,
      request.headers as Record<string, string>,
    );

    return reply.status(response.status).send(response.data);
  };
}

export async function proxyRoutes(
  app: FastifyInstance,
  options: ProxyRouteOptions,
) {
  app.all(
    "/users",
    createProxyHandler(options.proxyService, "users", "/users"),
  );
  app.all(
    "/users/*",
    createProxyHandler(options.proxyService, "users", "/users"),
  );
  app.all(
    "/products",
    createProxyHandler(options.proxyService, "products", "/products"),
  );
  app.all(
    "/products/*",
    createProxyHandler(options.proxyService, "products", "/products"),
  );
}
