import type { FastifyInstance } from "fastify";
import { check } from "./check.controller";

export async function healthRoutes(app: FastifyInstance) {
  app.get("/health", check);
}
