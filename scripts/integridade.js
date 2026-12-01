const fs = require("fs");
const path = require("path");
const { RAIZ, ARQUIVO_DOCUMENTO, sha256Arquivo, carregarContrato } = require("./util");

async function main() {
  const { contrato } = await carregarContrato();
  const doc = await contrato.consultarDocumento(1);
  const url = `http://127.0.0.1:8080/ipfs/${doc.cid}`;

  console.log("=== RECUPERAÇÃO NO IPFS ===");
  console.log("CID (lido do contrato):", doc.cid);
  console.log("Baixando de           :", url);

  const bytes = Buffer.from(await (await fetch(url)).arrayBuffer());
  const arquivoRecuperado = path.join(RAIZ, "recuperado", "contrato_recuperado.txt");
  fs.mkdirSync(path.dirname(arquivoRecuperado), { recursive: true });
  fs.writeFileSync(arquivoRecuperado, bytes);
  console.log("Salvo em              :", "recuperado/contrato_recuperado.txt", `(${bytes.length} bytes)`);

  const hashOriginal = sha256Arquivo(ARQUIVO_DOCUMENTO);
  const hashRecuperado = sha256Arquivo(arquivoRecuperado);
  const confere = await contrato.conferirIntegridade(1, hashRecuperado);

  console.log("\n=== INTEGRIDADE (SHA-256) ===");
  console.log("Original (local)      :", hashOriginal);
  console.log("Recuperado (IPFS)     :", hashRecuperado);
  console.log("Registrado (contrato) :", doc.hashSha256);
  console.log("Original == Recuperado:", hashOriginal === hashRecuperado ? "SIM" : "NÃO");
  console.log("conferirIntegridade() :", confere ? "true (íntegro)" : "false (ALTERADO)");
}

main().catch(console.error);
