import { getCarts } from "./api/cartsApi.js";
import { gerarRelatorio } from "./report/gerarRelatorio.js";

async function main() {
  const data = await getCarts();
  const carts = data.carts;

  const report = gerarRelatorio(carts);

  console.log("RELATÓRIO FINAL");
  console.log(report);
}

main();