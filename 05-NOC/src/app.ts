import { MongoDatabase } from "./data/mongo";
import { Server } from "./presentation/server";
import { envs } from "./config/plugins/envs.plugins";
import { PrismaClient } from "@prisma/client";

(async () => {
  await main();
})();

async function main() {
  await MongoDatabase.connect({
    mongoUrl: envs.MONGO_URL,
    dbName: envs.MONGO_DB_NAME,
  });

  const prisma = new PrismaClient();
  const newLog = await prisma.logModel.create({
    data: {
      level: "HIGH",
      message: "Test",
      origin: "App.ts",
    },
  });

  console.log(newLog);

  // Server.start();
}
