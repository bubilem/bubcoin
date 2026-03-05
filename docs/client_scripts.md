# Klientské skripty (Demo použití a integrace)

Abychom vám na startu s Bubcoinem usnadnili interakci a nemuseli jste si složitě pamatovat všechny definice POST a GET dotazů přes nástroje jako je Linuxový terminál, cURL, nebo oblíbený program Postman, vytvořili jsme pro vás snadný ukázkový klientský script.

Soubor najdete uvězněný do repozitáře ve složce pod názvem `examples/client_demo.js`.

## Jak toto API demo správně spustit?

Skript běží sám o sobě pod interpretrem jazyku Node.js. Není pro něj nutné nic složitě instalovat.
Pohodlně si stačí skrze operační systém otevřít jakoukoliv volnou další konzoli (nezávislou na terminálu aktuálně stále běžícího Bubcoin Serveru) a uvnitř složky tohoto projektu zavolat jednoduchý příkaz:

```bash
node examples/client_demo.js
```

## Co script pod pokličkou názorně ukazuje?

Tento klientský script spadne po spuštění do posloupného řetězce automatizovaných operací. Názorně tak předvádí reálné modelové použití celého blockchainu a interakci REST API rozhraní:

1. **Odeslání více rozdílných transakcí:** Aplikace připraví a okamžitě na backend vloží dva nové požadavky (Alice pošle Bobovi peníze; následně také Bob je předá Charliemu). Obě probíhají ve formátu JSON skrz zaslaný POST požadavek a propíšou se pouze do Mempoolu (čekárny).
2. **Nasimulování těžby:** Kód nasimuluje chování "těžařů", čili odešle GET požadavek /mine pro spuštění Proof of Work mechanismu a spočítání matematického hashe, aby se ony utvrzené a doposud čekající neutvrzené transakce natrvalo zavřely a zaplombovaly do společného platného bloku.
3. **Stažení a výpis stavu sítě:** Po vygenerování obdrží skript celý JSON všech bloků. Načte tím finální data pro budoucí zkontrolování na straně samotného libovolného klienta, kolik v sobě obsahuje bloků.
4. **Ověření integrity z venku:** Na závěr script provede pro celkovou zkoušku kontrolní ověření a dotazem prověří správně složenou blockchain pečeť z obou stran hashe voláním na stranu doménového isChainValid validátoru serveru.

Script nevyužívá stažené cizí knihovny – využívá vestavěný standardní `http` modul přímo od Node.js. Zdrojový soubor mimo jiné proto de facto slouží rovněž coby ideální ukázka psaní kódu pro vaší případnou integraci jakékoliv vlastní Node.js aplikace využívající backend bubcoinu.
