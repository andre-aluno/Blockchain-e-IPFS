const hre = require("hardhat");
const { ARQUIVO_DOCUMENTO, sha256Arquivo, carregarContrato } = require("./util");

async function main() {
  const cid = process.env.CID;
  const { contrato, deploy } = await carregarContrato();
  const [autor] = await hre.ethers.getSigners();
  const hash = sha256Arquivo(ARQUIVO_DOCUMENTO);

  console.log("=== INTERAÇÃO: registrarDocumento ===");
  console.log("Contrato :", deploy.endereco, `(rede ${hre.network.name})`);
  console.log("Autor    :", autor.address);
  console.log("CID      :", cid);
  console.log("SHA-256  :", hash);

  const tx = await contrato.registrarDocumento(cid, hash, "Contrato de prestacao de servicos - Alfa x Beta");
  const recibo = await tx.wait();
  const evento = contrato.interface.parseLog(recibo.logs[0]);

  console.log("\n--- Transação ---");
  console.log("Tx hash  :", recibo.hash);
  console.log("Bloco    :", recibo.blockNumber);
  console.log("De / Para:", recibo.from, "->", recibo.to);
  console.log("Gas usado:", recibo.gasUsed.toString());
  console.log("Status   :", recibo.status === 1 ? "sucesso" : "falha");
  console.log(`Evento   : ${evento.name}(id=${evento.args.id}, autor=${evento.args.autor}, cid=${evento.args.cid})`);

  const id = await contrato.totalDocumentos();
  const doc = await contrato.consultarDocumento(id);
  console.log(`\n--- consultarDocumento(${id}) ---`);
  console.log("cid         :", doc.cid);
  console.log("hashSha256  :", doc.hashSha256);
  console.log("descricao   :", doc.descricao);
  console.log("autor       :", doc.autor);
  console.log("registradoEm:", new Date(Number(doc.registradoEm) * 1000).toISOString());
}

main().catch(console.error);
