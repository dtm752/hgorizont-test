/**
 * Добавляет ключ FreeLLMAPI в refs хранилища секретов DSH (~/.dsh/.credentials.yaml).
 * Нужен, потому что провайдер объявляет apiKeyEnv и ищет значение в refs.
 *
 * Запуск: node scripts/add-freellmapi-credential.mjs
 */
import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const dsh = path.join(os.homedir(), ".dsh");
const credFile = path.join(dsh, ".credentials.yaml");
const envFile = path.join(dsh, ".env");
const backupFile = `${credFile}.backup-before-freellmapi`;

async function main() {
  const envText = await readFile(envFile, "utf8");
  const match = envText.match(/^FREELLMAPI_API_KEY=(.+(?:\r?\n)?)$/)[1].trim();
  if (!match) throw new Error("в ~/.dsh/.env нет FREELLMAPI_API_KEY");

  const text = await readFile(credFile, "utf8");
  if (text.includes("FREELLMAPI_API_KEY")) {
    console.log("refs уже содержит FREELLMAPI_API_KEY — ничего не меняю");
    return;
  }

  const lines = text.split(/\r?\n/);
  const refsIndex = lines.findIndex((line) => /^refs:\s*(.*)$/.test(line));
  if (refsIndex === -1) throw new Error("в .credentials.yaml нет секции refs");

  const inline = lines[refsIndex].replace(/^refs:\s*/, "").trim();
  const pairs = [];
  if (inline.startsWith("{")) {
    const inner = inline.replace(/^\{\s*/, "").replace(/\s*\}$/, "");
    for (const chunk of inner.split(",")) {
      const [key, ...rest] = chunk.split(":");
      if (!key.trim()) continue;
      pairs.push(`${key.trim()}: ${rest.join(":").trim()}`);
    }
  }

  pairs.push(`FREELLMAPI_API_KEY: ${match}`);

  lines[refsIndex] = "refs:";
  lines.splice(refsIndex + 1, 0, ...pairs.map((pair) => `  ${pair}`));

  await copyFile(credFile, backupFile);
  await writeFile(credFile, `${lines.join("\n").replace(/\n+$/, "")}\n`, "utf8");

  console.log(`добавлено ключей в refs: 1 (всего ${pairs.length})`);
  console.log(`резервная копия: ${backupFile}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
