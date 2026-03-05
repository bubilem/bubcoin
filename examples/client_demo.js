const http = require('http');

// Pomocná funkce pro HTTP volání (aby nebylo nutné instalovat axios/node-fetch)
function httpRequest(options, body = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(data) });
                } catch (e) {
                    resolve({ status: res.statusCode, data });
                }
            });
        });

        req.on('error', (e) => reject(e));

        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
}

const BASE_URL = {
    hostname: 'localhost',
    port: 3000,
};

async function runDemo() {
    console.log('🫧 Spouštím Bubcoin klientské demo...\n');

    // 1. Odeslání první transakce
    console.log('📝 1. Odesílám transakci: Alice -> Bob (Množství: 100)');
    const tx1 = await httpRequest({ ...BASE_URL, path: '/transaction', method: 'POST', headers: { 'Content-Type': 'application/json' } }, {
        from: 'Alice', to: 'Bob', amount: 100
    });
    console.log('Odpověď serveru:', tx1.data.message);

    // 2. Odeslání druhé transakce
    console.log('\n📝 2. Odesílám transakci: Bob -> Charlie (Množství: 20)');
    const tx2 = await httpRequest({ ...BASE_URL, path: '/transaction', method: 'POST', headers: { 'Content-Type': 'application/json' } }, {
        from: 'Bob', to: 'Charlie', amount: 20
    });
    console.log('Odpověď serveru:', tx2.data.message);

    // 3. Spuštění těžby (Proof of Work)
    console.log('\n⛏️  3. Těžím nový blok (Proof of Work)...');
    const mineMsg = await httpRequest({ ...BASE_URL, path: '/mine', method: 'GET' });
    console.log('Odpověď serveru:', mineMsg.data.message);
    console.log(`Nový blok má index: ${mineMsg.data.block.index} a Hash: ${mineMsg.data.block.hash}`);

    // 4. Stažení nového stavu sítě
    console.log('\n🔗 4. Stahuji aktuální stav blockchainu...');
    const blocks = await httpRequest({ ...BASE_URL, path: '/blocks', method: 'GET' });
    console.log(`Blockchain obsahuje celkem ${blocks.data.length} bloků.`);

    // 5. Validace integrity zřetězení
    console.log('\n✅ 5. Ověřuji integritu blockchainu...');
    const validation = await httpRequest({ ...BASE_URL, path: '/validate', method: 'GET' });
    console.log(`Výsledek ověření isChainValid(): ${validation.data === true ? 'V POŘÁDKU (Neporušeno)' : 'NENÍ VALIDNÍ (Kompromitováno)'}`);

    console.log('\n✨ Demo dokončeno.');
}

runDemo().catch(err => {
    console.error('Chyba při komunikaci se serverem (Běží server příkazem npm start?):', err.message);
});
