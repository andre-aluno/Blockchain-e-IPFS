pragma solidity ^0.8.24;

// Registra documentos guardados no IPFS: CID, hash SHA-256, autor e data
contract RegistroDocumentos {
    struct Documento {
        string cid;
        bytes32 hashSha256;
        string descricao;
        address autor;
        uint256 registradoEm;
    }

    uint256 public totalDocumentos;
    mapping(uint256 => Documento) private documentos;
    mapping(bytes32 => uint256) public idPorHash; // evita registrar o mesmo arquivo duas vezes

    event DocumentoRegistrado(uint256 indexed id, address indexed autor, string cid, bytes32 hashSha256);

    error CidVazio();
    error HashVazio();
    error DocumentoJaRegistrado(bytes32 hashSha256, uint256 idExistente);
    error DocumentoInexistente(uint256 id);

    function registrarDocumento(string calldata cid, bytes32 hashSha256, string calldata descricao)
        external
        returns (uint256 id)
    {
        if (bytes(cid).length == 0) revert CidVazio();
        if (hashSha256 == bytes32(0)) revert HashVazio();
        if (idPorHash[hashSha256] != 0) revert DocumentoJaRegistrado(hashSha256, idPorHash[hashSha256]);

        id = ++totalDocumentos;
        documentos[id] = Documento(cid, hashSha256, descricao, msg.sender, block.timestamp);
        idPorHash[hashSha256] = id;

        emit DocumentoRegistrado(id, msg.sender, cid, hashSha256);
    }

    function consultarDocumento(uint256 id) external view returns (Documento memory) {
        if (id == 0 || id > totalDocumentos) revert DocumentoInexistente(id);
        return documentos[id];
    }

    // compara o hash de um arquivo com o que foi registrado
    function conferirIntegridade(uint256 id, bytes32 hashSha256) external view returns (bool) {
        if (id == 0 || id > totalDocumentos) revert DocumentoInexistente(id);
        return documentos[id].hashSha256 == hashSha256;
    }
}
