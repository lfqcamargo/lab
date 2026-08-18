import { app } from "./main";
import { env } from "./configs/env";

const start = async () => {
  try {
    await app.listen({ port: env.PORT, host: "0.0.0.0" });
    console.log(`Server is running on ${env.API_SERVICE_URL}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

void start();
