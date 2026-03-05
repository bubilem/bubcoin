const fs = require('fs');
const path = require('path');
const Block = require('./Block');
const Transaction = require('./Transaction');

/**
 * Hlavní třída spravující stav sítě.
 */
class Blockchain {
    constructor() {
        this.difficulty = 2; // Nastavení obtížnosti těžby (počet úvodních nul)
        this.mempool = []; // Dočasné úložiště pro nezpracované transakce
        this.chain = [this.createGenesisBlock()]; // Inicializace prvním blokem

        this.dataPath = path.join(__dirname, '../data/blockchain.json');
        this.loadData();
    }

    /**
     * Načte data blockchainu a mempoolu z JSON souboru.
     */
    loadData() {
        if (fs.existsSync(this.dataPath)) {
            const data = JSON.parse(fs.readFileSync(this.dataPath, 'utf8'));

            this.chain = data.chain.map(b => {
                const block = new Block(b.index, b.timestamp, b.data, b.previousHash);
                block.nonce = b.nonce;
                block.hash = b.hash;
                return block;
            });
            this.mempool = data.mempool || [];
        } else {
            this.saveData();
        }
    }

    /**
     * Uloží celou strukturu do JSON souboru (pro vizuální prohlížení a úpravy).
     */
    saveData() {
        const dir = path.dirname(this.dataPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(this.dataPath, JSON.stringify({
            chain: this.chain,
            mempool: this.mempool
        }, null, 2), 'utf8');
    }

    /**
     * Vytvoření Genesis bloku (první blok řetězce).
     * @returns {Block}
     */
    createGenesisBlock() {
        // Používáme aktuální Unix timestamp
        const timestamp = Math.floor(Date.now() / 1000);
        return new Block(0, timestamp, [], '0');
    }

    /**
     * Vrátí poslední blok v řetězci.
     * @returns {Block}
     */
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    /**
     * Přidá transakci do mempoolu.
     * @param {Transaction} transaction 
     */
    addTransaction(transaction) {
        this.mempool.push(transaction);
        this.saveData(); // Uložení změn na disk
    }

    /**
     * Spustí těžbu a přidá nový blok s transakcemi do sítě.
     * @returns {Block} - Nově vytěžený blok
     */
    minePendingTransactions() {
        const previousBlock = this.getLatestBlock();
        const newIndex = previousBlock.index + 1;
        const timestamp = Math.floor(Date.now() / 1000);

        const block = new Block(newIndex, timestamp, this.mempool, previousBlock.hash);
        block.mineBlock(this.difficulty);

        console.log('Block successfully mined!');
        this.chain.push(block);

        // Po úspěšné těžbě vyprázdníme mempool
        this.mempool = [];

        // Uložení celého zřetězení na disk
        this.saveData();

        return block;
    }

    /**
     * Metoda pro ověření isChainValid()
     * Kontroluje, zda nebyl řetězec kompromitován.
     * Zejména po zásahu do souboru.
     * @returns {boolean}
     */
    isChainValid() {
        // Nejdříve načteme aktuální manuální stav ze souboru v reálném čase, kdyby ho student upravil
        if (fs.existsSync(this.dataPath)) {
            const data = JSON.parse(fs.readFileSync(this.dataPath, 'utf8'));
            this.chain = data.chain.map(b => {
                const block = new Block(b.index, b.timestamp, b.data, b.previousHash);
                block.nonce = b.nonce;
                block.hash = b.hash;
                return block;
            });
        }
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // Podmínka 1: Vypočítaný hash bloku nesouhlasí s uloženým hashem
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            // Podmínka 2: Předchozí hash neodpovídá hashi předchozího bloku
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }

        return true;
    }
}

module.exports = Blockchain;
