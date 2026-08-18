import { env } from "./env";

export const serviceConfig = {
  users: {
    url: env.USERS_SERVICE_URL,
    timeout: 10000,
  },
  products: {
    url: env.PRODUCTS_SERVICE_URL,
    timeout: 10000,
  },
} as const;
