const { chromium } = require("playwright");
const fs = require("fs");

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  console.log("Abra o WhatsApp Web e escaneie o QR Code...");
  await page.goto("https://web.whatsapp.com");

  // Espera login
  await page.waitForSelector("#pane-side", { timeout: 0 });
  console.log("Login detectado! Salvando sessão...");

  // Salva cookies + localStorage
  const state = await page.context().storageState();
  fs.writeFileSync("whatsapp-session.json", JSON.stringify(state, null, 2));
  console.log("✔ Cookies e localStorage salvos!");

  // --- SALVAR INDEXEDDB COM TRATAMENTO DE BANCO VAZIO ---
  const idbDump = await page.evaluate(async () => {
    const dump = {};
    const databases = await indexedDB.databases();

    for (const dbInfo of databases) {
      const dbName = dbInfo.name;
      dump[dbName] = {};

      const openReq = indexedDB.open(dbName);
      const db = await new Promise((resolve) => {
        openReq.onsuccess = () => resolve(openReq.result);
        openReq.onerror = () => resolve(null);
      });

      if (!db) continue;

      // IGNORA BANCOS SEM TABELAS
      if (!db.objectStoreNames.length) {
        continue;
      }

      const tx = db.transaction(db.objectStoreNames, "readonly");

      for (const storeName of db.objectStoreNames) {
        dump[dbName][storeName] = [];

        const store = tx.objectStore(storeName);
        const cursorReq = store.openCursor();

        await new Promise((resolve) => {
          cursorReq.onsuccess = (event) => {
            const cursor = event.target.result;
            if (cursor) {
              dump[dbName][storeName].push(cursor.value);
              cursor.continue();
            } else {
              resolve();
            }
          };
        });
      }
    }

    return dump;
  });

  fs.writeFileSync("whatsapp-indexeddb.json", JSON.stringify(idbDump, null, 2));
  console.log("✔ IndexedDB salvo com sucesso!");

  await browser.close();
})();
