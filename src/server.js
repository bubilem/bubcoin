const express = require('express');
const Blockchain = require('./Blockchain');
const Transaction = require('./Transaction');

const app = express();
app.use(express.json()); // Middleware pro zpracování JSON těl požadavků

// Inicializace naší sítě
const bubcoinBlockchain = new Blockchain();

/**
 * GET /blocks
 * Vrátí celý řetězec Bubcoinů.
 */
app.get('/blocks', (req, res) => {
    res.json(bubcoinBlockchain.chain);
});

/**
 * POST /transaction
 * Očekává JSON v těle: { "from": string, "to": string, "amount": number }
 * Přidá transakci do fronty (mempool).
 */
app.post('/transaction', (req, res) => {
    const { from, to, amount } = req.body;

    if (!from || !to || amount === undefined) {
        return res.status(400).json({ error: 'Chybí povinná pole transakce: from, to, amount' });
    }

    const transaction = new Transaction(from, to, amount);
    bubcoinBlockchain.addTransaction(transaction);

    res.json({ message: 'Transakce byla úspěšně přidána do mempoolu', transaction });
});

/**
 * GET /mine
 * Spustí těžbu (PoW), vezme transakce z mempoolu a přidá nový blok do sítě.
 */
app.get('/mine', (req, res) => {
    const newBlock = bubcoinBlockchain.minePendingTransactions();
    res.json({
        message: 'Nový blok byl úspěšně vytěžen a přidán do blockchainu',
        block: newBlock
    });
});

/**
 * GET /validate
 * Ověří, zda nebyl řetězec kompromitován na základě hashů.
 */
app.get('/validate', (req, res) => {
    const isValid = bubcoinBlockchain.isChainValid();
    res.json(isValid); // Vrací boolean podle PRD
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`🫧 Bubcoin Node běží na portu ${PORT}`);
    console.log(`========================================`);
    console.log(`Zobrazit bloky  : GET http://localhost:${PORT}/blocks`);
    console.log(`Těžit blok      : GET http://localhost:${PORT}/mine`);
    console.log(`Průběžně ověřit : GET http://localhost:${PORT}/validate`);
    console.log(`Nová transakce  : POST http://localhost:${PORT}/transaction`);
});
