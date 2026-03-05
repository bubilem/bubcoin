const crypto = require('crypto');

/**
 * Třída pro jeden blok v řetězci.
 */
class Block {
    /**
     * @param {number} index - Pořadí bloku
     * @param {number} timestamp - Čas vytvoření
     * @param {Array} data - Transakce uložené v bloku
     * @param {string} previousHash - Hash předchozího bloku
     */
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    /**
     * Generování hashe (SHA-256) na základě obsahu bloku.
     * Vzorec: Hash = SHA256(index + previousHash + timestamp + JSON.stringify(data) + nonce)
     * @returns {string} - Výsledný hash v hexadecimálním formátu
     */
    calculateHash() {
        return crypto.createHash('sha256')
            .update(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data) + this.nonce)
            .digest('hex');
    }

    /**
     * Implementace Proof of Work (Těžba). Hledá takový hash, který začíná určitým počtem nul.
     * @param {number} difficulty - Požadovaný počet úvodních nul
     */
    mineBlock(difficulty) {
        const target = Array(difficulty + 1).join('0');

        while (this.hash.substring(0, difficulty) !== target) {
            this.nonce++;
            this.hash = this.calculateHash();
        }

        console.log(`Block mined: ${this.hash}`);
    }
}

module.exports = Block;
