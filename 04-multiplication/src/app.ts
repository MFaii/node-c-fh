import { yarg } from "./config/plugins/args.plugin.js";
import { ServerApp } from "./presentation/server-app.js";

// Funcion anonima auto-invocada
(async () => {
  await main();
})();

async function main() {
  const {
    b: base,
    l: limit,
    s: showTable,
    n: fileName,
    d: fileDestination,
  } = yarg;
  ServerApp.run({ base, limit, showTable, fileName, fileDestination });
}
