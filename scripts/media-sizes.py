"""Measures every image and video used in the project galleries and writes their
proportions (width / height) to data/media-sizes.json, so the project pages can lay
them out in even rows without waiting for them to load.

Run again after adding visuals to data/projects.ts:  python3 scripts/media-sizes.py
Needs Pillow (pip install pillow) and ffprobe (brew install ffmpeg)."""

import json
import re
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
source = (ROOT / 'data' / 'projects.ts').read_text()
r2 = re.search(r"const R2 = '([^']+)'", source).group(1)

paths = set(re.findall(r"['`](?:video:)?((?:\$\{R2\}|/img)/[^'`]+\.(?:webp|png|jpe?g|mp4|webm|mov))['`]", source))
sizes = {}
for path in sorted(paths):
    if path.endswith(('.mp4', '.webm', '.mov')):
        target = path.replace('${R2}', r2) if path.startswith('${R2}') else str(ROOT / 'public' / path.lstrip('/'))
        out = subprocess.run(
            ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:stream_side_data=rotation',
             '-of', 'json', target],
            capture_output=True, text=True, timeout=60,
        )
        stream = json.loads(out.stdout or '{}').get('streams', [{}])[0]
        w, h = stream.get('width'), stream.get('height')
        rotation = abs(int(next((d.get('rotation', 0) for d in stream.get('side_data_list', [])), 0)))
        if rotation in (90, 270):
            w, h = h, w
    else:
        with Image.open(ROOT / 'public' / path.lstrip('/')) as im:
            w, h = im.size
    if w and h:
        sizes[path] = round(w / h, 4)
    else:
        print('could not measure', path)

(ROOT / 'data' / 'media-sizes.json').write_text(json.dumps(sizes, indent=2, ensure_ascii=False) + '\n')
print(len(sizes), 'visuals measured')
