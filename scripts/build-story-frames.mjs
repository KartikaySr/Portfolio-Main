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

specs = [
    # (slug, zip_glob, entry, crop_box, centering)
    ("rising-rajasthan", "Copy of Copy of Premraj*.zip", "1.png", (40, 290, 1170, 1536), (0.45, 0.20)),
    ("fracht-nairobi", "Purple White Simple*.zip", "12.png", (0, 138, 1080, 942), (0.50, 0.35)),
    ("iit-roorkee", "Copy of Premraj*.zip", "3.png", (560, 420, 2048, 1536), (0.50, 0.45)),
    ("amit-jain", "Untitled design.zip", "4.png", (215, 130, 845, 765), (0.50, 0.30)),
    ("shantanu-naidu", "Premraj Rajagopal*.zip", "2.png", (0, 120, 1140, 1536), (0.50, 0.35)),
    ("sanjeev-kapoor", "Untitled design.zip", "1.png", (0, 146, 1080, 950), (0.50, 0.35)),
]

for slug, zpat, entry, box, ctr in specs:
    im = load_from_zip(zpat, entry).crop(box)
    # 16:10 editorial frame (960x600) works cleanly across 3D monument (16:9) & dossier cards
    fitted = ImageOps.fit(im, (960, 600), method=Image.Resampling.LANCZOS, centering=ctr)
    fitted = ImageEnhance.Contrast(fitted).enhance(1.04)
    fitted = ImageEnhance.Sharpness(fitted).enhance(1.08)
    dest = out_dir / f"{slug}.webp"
    fitted.save(dest, "WEBP", quality=82, method=6)
    print(f"[story-frames] {dest.name}: {fitted.size[0]}x{fitted.size[1]} ({dest.stat().st_size / 1024:.1f} KB)")
`;

execFileSync('python3', ['-c', pyScript], { stdio: 'inherit' });
