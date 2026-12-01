/**
 * Переносит блок провайдера freellmapi из глобального патча в профильный,
 * чтобы провайдер был объявлен ровно один раз.
 *
 * Запуск: node scripts/merge-freellmapi-config.mjs
 */
import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const dsh = path.join(os.homedir(), ".dsh");
const globalFile = path.join(dsh, "cordis.patch.yml.disabled-duplicate");
const profileFile = path.join(dsh, "profiles", "desktop", "cordis.patch.yml");
const backupFile = path.join(dsh, "profiles", "desktop", "cordis.patch.yml.backup-before-freellmapi");

async function main() {
  const globalText = await readFile(globalFile, "utf8");
  const profileText = await readFile(profileFile, "utf8");

  const start = globalText.indexOf("      freellmapi:");
  if (start === -1) throw new Error("в глобальном файле нет блока freellmapi");
  const endMarker = globalText.indexOf("- id: agent-default-model", start);
  if (endMarker === -1) throw new Error("не найден конец блока freellmapi");

  const block = globalText.slice(start, endMarker).replace(/\s+$/, "\n");

  if (profileText.includes("      freellmapi:")) {
    console.log("в профиле уже есть freellmapi — ничего не меняю");
    return;
  }

  const anchor = profileText.indexOf("    providers:");
  if (anchor === -1) throw new Error("в профиле не найден список providers");

  const insertAt = profileText.indexOf("\n", anchor) + 1;
  const updated = profileText.slice(0, insertAt) + block + profileText.slice(insertAt);

  await copyFile(profileFile, backupFile);
  await writeFile(profileFile, updated, "utf8");

  console.log(`вставлено ${block.split("\n").length} строк в ${profileFile}`);
  console.log(`резервная копия: ${backupFile}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
