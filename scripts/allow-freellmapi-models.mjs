/**
 * Разрешает модели FreeLLMAPI для выбора в сессии: добавляет записи в
 * subagent-model-selection-settings.allowedModels профильного конфига.
 *
 * Запуск: node scripts/allow-freellmapi-models.mjs
 */
import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const profileFile = path.join(os.homedir(), ".dsh", "profiles", "desktop", "cordis.patch.yml");
const backupFile = `${profileFile}.backup-before-allowed-models`;

const ADDITIONS = [
  { provider: "freellmapi", model: "auto" },
  { provider: "freellmapi", model: "fusion" },
  { provider: "freellmapi", model: "gemini-3.8-flash" },
  { provider: "freellmapi", model: "qwen3.8-27b" },
  { provider: "freellmapi", model: "gpt-oss-120b" },
];

async function main() {
  const text = await readFile(profileFile, "utf8");
  const anchorIndex = text.indexOf("    allowedModels:\n");
  if (anchorIndex === -1) throw new Error("не найден allowedModels в профильном конфиге");

  const insertAt = anchorIndex + "    allowedModels:\n".length;
  const existing = text.slice(insertAt, text.indexOf("\n\n", insertAt));

  const missing = ADDITIONS.filter(
    (item) => !existing.includes(`model: ${item.model}\n`) || !existing.includes(item.provider),
  );

  if (missing.length === 0) {
    console.log("все модели уже разрешены");
    return;
  }

  const block = missing
    .map((item) => `      - provider: ${item.provider}\n        model: ${item.model}\n`)
    .join("");

  await copyFile(profileFile, backupFile);
  await writeFile(profileFile, text.slice(0, insertAt) + block + text.slice(insertAt), "utf8");

  console.log(`добавлено ${missing.length} моделей`);
  console.log(`резервная копия: ${backupFile}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
