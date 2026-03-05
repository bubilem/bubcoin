# Údržba serveru a práce s daty

Tato příručka popisuje základní kroky pro běh a údržbu vašeho Bubcoin node – edukativní blockchainové sítě.

## Zastavení serveru
V terminálu, ve kterém máte Node.js proces otevřený (kde běží server na portu 3000), stiskněte klávesovou zkratku `Ctrl + C` na klávesnici. Tím potvrdíte bezpečné a okamžité ukončení aplikace.

## Ukládání dat (Persistence)
Blockchain se automaticky ukládá do fyzického souboru sady zvané data persistence: `data/blockchain.json`. Tento soubor se trvale vytvoří při prvním startu, pokud zrovna na disku neexistuje.
Každá nová transakce odeslaná do paměti (tzv. "mempoolu") a zároveň i každý nově obohacený vytěžený blok (vyžadující asymetrický Proof of Work) se do tohoto souboru okamžitě propíší, aby se předešlo jakékoli ztrátě dat při pádu nebo nevyžádanému restartu serveru.

## Odolnost blockchainu: Jak si nasimulovat útok na síť?
Chcete-li otestovat nezměnitelnost uložené historie a validaci REST API ochrany (rozhraní `GET /validate`):
1. Běžte do kořenového umístění a otevřete JSON soubor `data/blockchain.json` v textovém editoru.
2. Nalezněte blok většího čísla (např. s indexem 1 nebo 2), a pokuste se "zfalšovat historii" — zadejte například naprosto jinou částku v poli `amount`, nebo podvrhněte příjemce platby.
3. Server ihned pro detekci při zavolání endpointu `/validate` rozpozná podvrhnutí zfalšované skutečnosti díky nesrovnalostům ve vypočtených SHA-256 hashech a následném porušeném provázání celého řetězce bloku. Všichni v síti tak okamžitě zjistí, že tato historická databáze je kompromitována.

## Restart blockchainu (Kompletní smazání dat)
Pokud chcete celou svou síť úplně zahodit a resetovat databázi do výchozího stavu k jedinému Genesis bloku:
1. Nejprve **vypněte probíhající server** (viz sekce Zastavení serveru v tomto návodu výše).
2. Následně v průzkumníku Windows nebo v editoru plně **vymažte soubor** `data/blockchain.json`.
3. Server poté standardně **znovu spusťte** příkazem `npm start`. Blockchain naběhne "od začátku" s prázdnou sadou.
