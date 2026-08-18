import fastify from "fastify";
import { ProxyService } from "./proxy/proxy.service";
import axios from "axios";
import { healthRoutes } from "./health/health.routes";
import { proxyRoutes } from "./proxy/proxy.routes";

const proxyService = new ProxyService(axios);

export const app = fastify();

app.register(healthRoutes);
app.register(proxyRoutes, { proxyService });
