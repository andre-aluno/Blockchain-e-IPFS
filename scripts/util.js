const fs = require("fs");
const path = require("path");
const { ethers } = require("hardhat");

const RAIZ = path.join(__dirname, "..");
const ARQUIVO_DOCUMENTO = path.join(RAIZ, "documentos", "contrato_prestacao_servicos.txt");

const sha256Arquivo = (caminho) => ethers.sha256(fs.readFileSync(caminho));

async function carregarContrato() {
  const deploy = JSON.parse(fs.readFileSync(path.join(RAIZ, "deployment.json"), "utf8"));
  const contrato = await ethers.getContractAt("RegistroDocumentos", deploy.endereco);
  return { contrato, deploy };
}

module.exports = { RAIZ, ARQUIVO_DOCUMENTO, sha256Arquivo, carregarContrato };
