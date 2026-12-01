const fs = require("fs");
const path = require("path");
const hre = require("hardhat");
const { RAIZ, carregarContrato } = require("./util");

async function main() {
  const { contrato, deploy } = await carregarContrato();
  const [signatario] = await hre.ethers.getSigners();
  const doc = await contrato.consultarDocumento(1);

  const mensagem = [
    "Projeto: RegistroDocumentos",
    "Declaro ser o autor do documento registrado abaixo.",
    `Contrato: ${deploy.endereco}`,
    `Rede: ${deploy.rede} (chainId ${deploy.chainId})`,
    "Documento id: 1",
    `CID: ${doc.cid}`,
    `SHA-256: ${doc.hashSha256}`,
  ].join("\n");
  const assinatura = await signatario.signMessage(mensagem);

  console.log("=== ASSINATURA DIGITAL ===");
  console.log("Signatário :", signatario.address);
  console.log("Mensagem   :\n" + mensagem);
  console.log("Hash EIP-191:", hre.ethers.hashMessage(mensagem));
  console.log("Assinatura :", assinatura);

  const saida = { signatario: signatario.address, mensagem, assinatura };
  fs.writeFileSync(path.join(RAIZ, "assinatura.json"), JSON.stringify(saida, null, 2));
  console.log("Salvo em assinatura.json");
}

main().catch(console.error);
