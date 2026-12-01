/**
 * Скачивает реальные фотографии походов со страницы организации и готовит
 * их для галереи сайта: JPEG + WebP (400/800/1200/оригинал).
 *
 * Источник — фотографии «Хрустального горизонта» на cryst-horizon.orgs.biz
 * (изображения отдаются CDN ВКонтакте).
 *
 * Запуск: node scripts/fetch-gallery.mjs
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imgDir = path.join(root, "public", "assets", "img");
const webpDir = path.join(imgDir, "webp");

const SOURCES = [
  "DEJ_WLrvxJkm1g3x6vA6N_nHQjhEBT3Z7RX0BNNPAL0d5zWj_7uvR9PhUnuabwpdE9JXO-RiSQ-fnZElAaHTZ6aS.jpg",
  "aexE_tf4XzA7NA19wnCtL3smG_O9EEd6yVEwl6DRNjCwOFVWQjYkqxc50Z1cabNyzbHgSzDiswls-7FBBNPAJIWt.jpg",
  "_N4Ayug3HDFlgou_hOCTkDpliGSHg_x-ItqTyFdLNK92h_fBLKE3fxaPwXkZhkt_Sw9biFRykVtIs7qP6oIvyZLJ.jpg",
  "4gjUL2M38utSObWaEeO7oy8qtqTRsOwPanyha7GbEaA4QBCS_T2SLXW2XwB72FPPiqLIQ66c1ebeN3T9qn6d_h4i.jpg",
  "B87-1EM1B_enbtTrtcFrove15FHAhAXvbIoDOfp91CVTvGrH0ilL0kmYVOP8FKIFwSDnPm6NrcOgGkiqhUGs3Rit.jpg",
  "X5FwdemrnYGe0Of0iwuANcOT9bwQUdnXD6h1q58fla_DskGXsWKNO8pTub4gYVA0h4Pqs6yxqFAX-Mcuf2AgmR4q.jpg",
];

async function main() {
  await mkdir(webpDir, { recursive: true });

  for (const [index, file] of SOURCES.entries()) {
    const name = `gallery-${index + 1}`;
    const url = `https://pp.userapi.com/s/v1/if2/${file}?quality=95&from=bu&cs=1280x0`;
    const response = await fetch(url);
    if (!response.ok) {
      console.log(`${name}: HTTP ${response.status} — пропущено`);
      continue;
    }
    const buffer = Buffer.from(await response.arrayBuffer());

    const meta = await sharp(buffer).metadata();
    const base = sharp(buffer).resize({ width: Math.min(meta.width ?? 1280, 1280) });

    await base.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(imgDir, `${name}.jpg`));
    for (const width of [400, 800, 1200]) {
      await base.clone().resize({ width }).webp({ quality: 82 }).toFile(
        path.join(webpDir, `${name}-${width}w.webp`),
      );
    }
    await base.clone().webp({ quality: 84 }).toFile(path.join(webpDir, `${name}.webp`));
    console.log(`${name}: ${meta.width}x${meta.height} -> готово`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
