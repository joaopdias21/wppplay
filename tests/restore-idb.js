const fs = require("fs");

async function restoreIndexedDB(page) {
  if (!fs.existsSync("whatsapp-indexeddb.json")) {
    console.log("⚠ Nenhum arquivo whatsapp-indexeddb.json encontrado.");
    return;
  }

  const idbDump = JSON.parse(fs.readFileSync("whatsapp-indexeddb.json", "utf8"));

  console.log("⏳ Restaurando IndexedDB...");

  await page.evaluate(async (idbDump) => {
    for (const dbName of Object.keys(idbDump)) {
      const openReq = indexedDB.open(dbName);
      const db = await new Promise((resolve) => {
        openReq.onsuccess = () => resolve(openReq.result);
        openReq.onerror = () => resolve(null);
      });

      if (!db || !db.objectStoreNames.length) continue;

      const tx = db.transaction(db.objectStoreNames, "readwrite");

      for (const storeName of Object.keys(idbDump[dbName])) {
        const store = tx.objectStore(storeName);

        for (const record of idbDump[dbName][storeName]) {
          store.put(record);
        }
      }

      await new Promise((resolve) => (tx.oncomplete = resolve));
    }
  }, idbDump);

  console.log("✔ IndexedDB restaurado!");
}

module.exports = { restoreIndexedDB };
