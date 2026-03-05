# Bubcoin (Educational Blockchain)

Experimentální, minimalistické blockchainové API navržené pro výuku principů distribuovaných databází.
Projekt využívá Node.js modul `crypto` pro bezpečné zpracování šifrovaného SHA-256 algoritmu s hashi a `express.js` pro ukázku jednoduchého REST API ovládaní ze sítě.

## Co je to vůbec Blockchain?

Základní blockchain funguje jako neměnná, volně distribuovaná databáze historických záznamů. Ukládá veškeré probíhající transakce strukturovaně do jednotlivých seřazených balíčků – "bloků". Pokaždé ale, když je tvořen nový blok, vsadí do něj matematicky asymetricky zašifrovaný obsah takzvané "pečeti" od svého přesného předchůdce neboli hash. Takto zaplombované a pevně zamykané bloky jsou díky tomu trvale matematicky zřetězené bezpečně jeden pro druhého navzájem do historie.

V praxi to potom velice jasně znamená, že **pokud by se v databázi kdokoliv nějak záměrně pokusil bez vědomí sítě trvale upravit cizí transakci hluboko v historickém archivu, úprava mu sice fyzicky v JSON souboru projde, nicméně ta drobná chyba bez milosti úplně zneplatní aktuální zaplombování onoho hashe v onom narušeném bloku** – a celé následné řetězení do další budoucnosti bude rázem rozdrobené jako lavina. Validace tím pádem po síti snadno všem dokáže, že tento konkrétní blockchain byl pozměněn a zruší důvěru k uzlu s takovou porušenou sadou záznamů.

Projekt Bubcoin proto velice hravě ukazuje tyto prvky v praxi:
- **Integrita a stálost dat v JSON databázi** (Ověřování dat v řetězci bez závislosti a důvěřivosti cizí platformy nad ním podepsané).
- **Zabezpečení kryptografiemi** (Aplikace výkonného nativního Node SHA-256 standardu chránící párování uzlu).
- **Provedený důkaz o práci (Proof of Work)** (Systémová pojistka simulující spálený výpočetní výkon "těžby", kterým je třeba matematicky rozluštit prázdnou sadu chybějících nul za cenu spálení obřích limitů počítačových cyklů - a to jen proto, aby počítači trvalo daný blok "uzavřít a zašifrovat" pro validní řetězec z důvodu stížení útoků).

---

## Kompletní manuály a návody studia

Ke svému stávajícímu Bubcoin API je Vám vždy přímo v projektu k dispozici rovnou také separátní manuál, kde vše postupně pochopíte:

- [Příručka pro údržbu a správu databáze](docs/maintenance.md) - Jak server korektně v RAM zastavit, restartovat do clean slate či jak záměrně vyvolat a monitorovat nasimulovaný útok, pokud Vás zajímá validita isChainValid.
- [Klientské skripty a Demo použití pro API integrace](docs/client_scripts.md) - Ukázka Node.js skriptů pro programové automatické posílání operací a napojování Vašich nástrojů skrze cizí systém, aniž by jste si ručně tahali HTTP dotazy.

## Instalace a spuštění

1. Otevřete terminál ve složce projektu.
2. Nainstalujte závislosti:
   ```bash
   npm install
   ```
3. Spusťte Node.js server:
   ```bash
   npm start
   ```
4. Server začne naslouchat na adrese `http://localhost:3000`

## HTTP REST API Endpoints

Můžete využít nástroje jako je [Postman](https://www.postman.com/), Insomnia, nebo vestavěný příkaz `curl`.

### 1. Zobrazení blockchainu
- **HTTP:** `GET /blocks`
- **Popis:** Vrátí celý řetězec bloků ve formátu JSON včetně prvního Genesis bloku.

**Příklad s cURL:**
```bash
curl http://localhost:3000/blocks
```

### 2. Přidání nové transakce
- **HTTP:** `POST /transaction`
- **Popis:** Přidá transakci do fronty (tzv. `mempool`), odkud čeká na zápis do nového bloku pomocí těžby.
- **Tělo (JSON):**
  ```json
  {
    "from": "Alice",
    "to": "Bob",
    "amount": 50
  }
  ```

**Příklad s cURL:**
```bash
curl -X POST http://localhost:3000/transaction \
-H "Content-Type: application/json" \
-d "{\"from\":\"Alice\", \"to\":\"Bob\", \"amount\":50}"
```

### 3. Těžba bloku (Proof of Work)
- **HTTP:** `GET /mine`
- **Popis:** Spustí těžbu, vezme všechny transakce z mempoolu a dohledá k nim validní hash. Nový blok se přidá do sítě.

**Příklad s cURL:**
```bash
curl http://localhost:3000/mine
```

### 4. Validace záznamů a integrity
- **HTTP:** `GET /validate`
- **Popis:** Projde všechny existující bloky, porovná jejich vypočítané hashe se zapsanými hashi a ověří správné provázání v celém řetězci (`previousHash`).
- **Návratová hodnota:** `true` (validní), `false` (narušený řetězec).

**Příklad s cURL:**
```bash
curl http://localhost:3000/validate
```

## Licence

Tento projekt je licencován pod [MIT licencí](LICENSE) - viz soubor [LICENSE](LICENSE) pro detaily.
