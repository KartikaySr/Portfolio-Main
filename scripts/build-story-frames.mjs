#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pyScript = `
import os, glob, zipfile, io, pathlib
from PIL import Image, ImageOps, ImageEnhance

root = pathlib.Path(${JSON.stringify(rootDir)})
out_dir = root / "public" / "assets" / "story"
out_dir.mkdir(parents=True, exist_ok=True)

def load_from_zip(pattern, inner_name):
    matches = sorted(glob.glob(str(root / pattern)))
    if not matches:
        raise FileNotFoundError(f"Missing zip matching {pattern}")
    with zipfile.ZipFile(matches[0], "r") as zf:
        data = zf.read(inner_name)
    return Image.open(io.BytesIO(data)).convert("RGB")

def load_root_png(pattern):
    matches = sorted(glob.glob(str(root / pattern)))
    if not matches:
        raise FileNotFoundError(f"Missing root PNG matching {pattern}")
    return Image.open(matches[0]).convert("RGB")

# Inspect dimensions of the 3 root PNGs for exact proportional crops
im_r1 = load_root_png("Copy of Premraj*.png")
im_r2 = load_root_png("Untitled design.png")
im_r3 = load_root_png("White Decorative*.png")
print("Root PNG sizes:", im_r1.size, im_r2.size, im_r3.size)

def trim_white_sides(im):
    w, h = im.size
    px = im.load()
    xs = [x for x in range(w) if not (all(c > 246 for c in px[x, h // 4]) and all(c > 246 for c in px[x, (h * 3) // 4]))]
    ys = [y for y in range(h) if not (all(c > 246 for c in px[w // 4, y]) and all(c > 246 for c in px[(w * 3) // 4, y]))]
    return im.crop((min(xs), min(ys), max(xs) + 1, max(ys) + 1))

# Left half of root_1 = clean full-height Amit Jain photo without foreground phone arm
r1_w, r1_h = im_r1.size
amit_clean = im_r1.crop((0, int(r1_h * 0.04), int(r1_w * 0.48), int(r1_h * 0.72)))

# root_2 = Tata Power Ratan Tata tribute (trim white bars & frame upper body + tribute portrait)
tata_trim = trim_white_sides(im_r2)
tw, th = tata_trim.size
tata_clean = tata_trim.crop((0, int(th * 0.05), tw, int(th * 0.86)))

# root_3 = JECRC Incubation Centre sign (trim white bars & focus upper 78%)
jic_trim = trim_white_sides(im_r3)
jw, jh = jic_trim.size
jic_clean = jic_trim.crop((0, int(jh * 0.04), jw, int(jh * 0.82)))

items = [
    ("rising-rajasthan", load_from_zip("Copy of Copy of Premraj*.zip", "1.png").crop((40, 290, 1170, 1536)), (0.45, 0.20)),
    ("fracht-nairobi", load_from_zip("Purple White Simple*.zip", "12.png").crop((0, 138, 1080, 942)), (0.50, 0.35)),
    ("iit-roorkee", load_from_zip("Copy of Premraj*.zip", "3.png").crop((560, 420, 2048, 1536)), (0.50, 0.45)),
    ("jecrc-incubation", jic_clean, (0.50, 0.30)),
    ("tata-tribute", tata_clean, (0.50, 0.40)),
    ("amit-jain", amit_clean, (0.50, 0.28)),
    ("shantanu-naidu", load_from_zip("Premraj Rajagopal*.zip", "2.png").crop((0, 120, 1140, 1536)), (0.50, 0.35)),
    ("sanjeev-kapoor", load_from_zip("Untitled design.zip", "1.png").crop((0, 146, 1080, 950)), (0.50, 0.35)),
]

for slug, im, ctr in items:
    fitted = ImageOps.fit(im, (960, 600), method=Image.Resampling.LANCZOS, centering=ctr)
    fitted = ImageEnhance.Contrast(fitted).enhance(1.04)
    fitted = ImageEnhance.Sharpness(fitted).enhance(1.08)
    dest = out_dir / f"{slug}.webp"
    fitted.save(dest, "WEBP", quality=82, method=6)
    print(f"[story-frames] {dest.name}: {fitted.size[0]}x{fitted.size[1]} ({dest.stat().st_size / 1024:.1f} KB)")
`;

execFileSync('python3', ['-c', pyScript], { stdio: 'inherit' });
