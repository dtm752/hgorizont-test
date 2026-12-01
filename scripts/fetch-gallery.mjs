/**
 * Скачивает реальные фотографии походов «Хрустального горизонта» со страницы
 * каталога (изображения отдаются CDN ВКонтакте) и готовит их для галереи:
 * JPEG-фолбэк + WebP 400/800/1200/оригинал.
 *
 * Запуск: node scripts/fetch-gallery.mjs
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imgDir = path.join(root, "public", "assets", "img");
const webpDir = path.join(imgDir, "webp");

const AS_1280 =
  "as=32x24,48x36,72x54,108x81,160x120,240x180,360x270,480x360,540x405,640x480,720x540,1080x810,1280x960";
const AS_1200 =
  "as=32x24,48x36,72x54,108x81,160x120,240x180,360x270,480x360,540x405,640x480,720x540,1080x810,1200x900";

const SOURCES = [
  { file: "DEJ_WLrvxJkm1g3x6vA6N_nHQjhEBT3Z7RX0BNNPAL0d5zWj_7uvR9PhUnuabwpdE9JXO-RiSQ-fnZElAaHTZ6aS.jpg", as: AS_1280, cs: "1280x960" },
  { file: "aexE_tf4XzA7NA19wnCtL3smG_O9EEd6yVEwl6DRNjCwOFVWQjYkqxc50Z1cabNyzbHgSzDiswls-7FBBNPAJIWt.jpg", as: AS_1280, cs: "1080x810" },
  { file: "_N4Ayug3HDFlgou_hOCTkDpliGSHg_x-ItqTyFdLNK92h_fBLKE3fxaPwXkZhkt_Sw9biFRykVtIs7qP6oIvyZLJ.jpg", as: AS_1280, cs: "1080x810" },
  { file: "4gjUL2M38utSObWaEeO7oy8qtqTRsOwPanyha7GbEaA4QBCS_T2SLXW2XwB72FPPiqLIQ66c1ebeN3T9qn6d_h4i.jpg", as: AS_1280, cs: "1080x810" },
  { file: "B87-1EM1B_enbtTrtcFrove15FHAhAXvbIoDOfp91CVTvGrH0ilL0kmYVOP8FKIFwSDnPm6NrcOgGkiqhUGs3Rit.jpg", as: AS_1280, cs: "1080x810" },
  { file: "X5FwdemrnYGe0Of0iwuANcOT9bwQUdnXD6h1q58fla_DskGXsWKNO8pTub4gYVA0h4Pqs6yxqFAX-Mcuf2AgmR4q.jpg", as: AS_1200, cs: "1080x810" },
];

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
  Referer: "https://cryst-horizon.orgs.biz/",
  Accept: "image/*",
};

async function main() {
  await mkdir(webpDir, { recursive: true });

  for (const [index, source] of SOURCES.entries()) {
    const name = `gallery-${index + 1}`;
    const url = `https://pp.userapi.com/s/v1/if2/${source.file}?quality=95&${source.as}&from=bu&cs=${source.cs}`;
    const response = await fetch(url, { headers: HEADERS });
    if (!response.ok) {
      console.log(`${name}: HTTP ${response.status} — пропущено`);
      continue;
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    const meta = await sharp(buffer).metadata();
    const base = sharp(buffer).rotate();

    await base.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(imgDir, `${name}.jpg`));
    for (const width of [400, 800, 1200]) {
      if (width >= (meta.width ?? 1200)) continue;
      await base.clone().resize({ width }).webp({ quality: 82 }).toFile(
        path.join(webpDir, `${name}-${width}w.webp`),
      );
    }
    await base.clone().webp({ quality: 84 }).toFile(path.join(webpDir, `${name}.webp`));
    console.log(`${name}: ${meta.width}x${meta.height}, ${Math.round(buffer.length / 1024)} КБ`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
