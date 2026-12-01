const fs = require("fs");
const path = require("path");
const hre = require("hardhat");
const { RAIZ } = require("./util");

async function main() {
  const [implantador] = await hre.ethers.getSigners();
  const { chainId } = await hre.ethers.provider.getNetwork();

  const contrato = await hre.ethers.deployContract("RegistroDocumentos");
  await contrato.waitForDeployment();
  const endereco = await contrato.getAddress();
  const recibo = await contrato.deploymentTransaction().wait();

  console.log("=== DEPLOY: RegistroDocumentos ===");
  console.log("Rede            :", hre.network.name, `(chainId ${chainId})`);
  console.log("Conta implantad.:", implantador.address);
  console.log("Endereço        :", endereco);
  console.log("Tx do deploy    :", recibo.hash);
  console.log("Bloco           :", recibo.blockNumber);
  console.log("Gas usado       :", recibo.gasUsed.toString());
  console.log("Status          :", recibo.status === 1 ? "sucesso" : "falha");

  const dados = {
    contrato: "RegistroDocumentos",
    endereco,
    rede: hre.network.name,
    chainId: chainId.toString(),
    implantador: implantador.address,
    txHash: recibo.hash,
    bloco: recibo.blockNumber,
    gasUsado: recibo.gasUsed.toString(),
    parametrosConstrutor: [],
    data: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(RAIZ, "deployment.json"), JSON.stringify(dados, null, 2));
  console.log("Dados salvos em deployment.json");
}

main().catch(console.error);
