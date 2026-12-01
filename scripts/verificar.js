const fs = require("fs");
const path = require("path");
const { ethers } = require("hardhat");
const { RAIZ, carregarContrato } = require("./util");

const ok = (condicao) => (condicao ? "OK" : "FALHOU");

async function main() {
  const { contrato, deploy } = await carregarContrato();
  const { signatario, mensagem, assinatura } = JSON.parse(fs.readFileSync(path.join(RAIZ, "assinatura.json"), "utf8"));
  const doc = await contrato.consultarDocumento(1);
  const recuperado = ethers.verifyMessage(mensagem, assinatura);

  console.log("=== VERIFICAÇÃO DA ASSINATURA ===");
  console.log("Endereço recuperado    :", recuperado);
  console.log("Signatário declarado   :", signatario);
  console.log("Autor no contrato      :", doc.autor);
  console.log("");
  console.log("[1] Recuperado == declarado          :", ok(recuperado === signatario));
  console.log("[2] Recuperado == autor on-chain     :", ok(recuperado === doc.autor));
  console.log("[3] Mensagem cita o contrato correto :", ok(mensagem.includes(deploy.endereco)));
  console.log("[4] Mensagem cita o CID registrado   :", ok(mensagem.includes(`CID: ${doc.cid}`)));

  const adulterada = mensagem.replace("Documento id: 1", "Documento id: 2");
  const recuperadoAdulterada = ethers.verifyMessage(adulterada, assinatura);
  console.log("\n=== TESTE COM MENSAGEM ADULTERADA (id 1 -> 2) ===");
  console.log("Endereço recuperado    :", recuperadoAdulterada);
  console.log("[5] Adulteração detectada            :", ok(recuperadoAdulterada !== signatario));
}

main().catch(console.error);
