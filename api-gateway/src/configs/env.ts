import "dotenv/config";

export const env = {
  PORT: Number(process.env.PORT || 3000),
  JWT_SECRET: process.env.JWT_SECRET || "secret",
  API_SERVICE_URL: process.env.API_SERVICE_URL || "http://localhost:3000",
  USERS_SERVICE_URL: process.env.USERS_SERVICE_URL || "http://localhost:3001",
  PRODUCTS_SERVICE_URL:
    process.env.PRODUCTS_SERVICE_URL || "http://localhost:3002",
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",
} as const;
