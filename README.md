# Registro de Documentos com Blockchain e IPFS

Exame de Habilidades - Computação Distribuída e Blockchain

O contrato de prestação de serviços (`documentos/`) é enviado ao IPFS. O CID e o hash SHA-256 do arquivo são registrados no contrato `RegistroDocumentos` (rede local Hardhat). Depois o autor assina uma mensagem com o endereço do contrato e o CID, e a assinatura é verificada.

## Como rodar

Precisa do Node.js e do IPFS Desktop aberto.

```
npm install
npx hardhat node
```

Em outro terminal:

```
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
export CID=<cid do arquivo no IPFS>
npx hardhat run scripts/interagir.js --network localhost
npx hardhat run scripts/integridade.js --network localhost
npx hardhat run scripts/assinar.js --network localhost
npx hardhat run scripts/verificar.js --network localhost
```
