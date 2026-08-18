import type { FastifyReply, FastifyRequest } from "fastify";

export async function check(_request: FastifyRequest, reply: FastifyReply) {
  return reply.status(200).send({ status: "ok" });
}
