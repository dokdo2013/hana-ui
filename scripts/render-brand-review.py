"""Create per-ID color/light, color/dark, mono contact sheets. Requires CairoSVG and Pillow."""
import io
import json
import sys
from pathlib import Path

import cairosvg
from PIL import Image, ImageDraw

out = Path(sys.argv[1] if len(sys.argv) > 1 else 'artifacts/brand-review')
rows = json.loads((out / 'render-input.json').read_text())
cols, per_page = 3, 30
width, height = 260, 106
metrics = []
for start in range(0, len(rows), per_page):
    batch = rows[start:start + per_page]
    sheet = Image.new('RGB', (cols * width, ((len(batch) + cols - 1) // cols) * height), '#e8e8e8')
    for i, row in enumerate(batch):
        x, y = (i % cols) * width, (i // cols) * height
        result = {'id': row['id'], 'modes': []}
        for j, (svg, bg) in enumerate(zip(row['svgs'], ('#ffffff', '#161616', '#ffffff'))):
            tile = Image.new('RGBA', (82, 82), bg)
            try:
                glyph = Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg.encode()))).convert('RGBA')
                alpha = glyph.getchannel('A')
                result['modes'].append({'bbox': alpha.getbbox()})
                tile.alpha_composite(glyph, (3, 3))
            except Exception as err:
                result['modes'].append({'error': str(err)})
                ImageDraw.Draw(tile).text((3, 34), 'RENDER ERROR', fill='#e11')
            sheet.paste(tile.convert('RGB'), (x + 3 + j * 84, y + 3))
        ImageDraw.Draw(sheet).text((x + 4, y + 88), row['id'], fill='#111111')
        metrics.append(result)
    sheet.save(out / f'sheet-{start // per_page + 1:02}.png')
(out / 'metrics.json').write_text(json.dumps(metrics, indent=2) + '\n')
print(f'{len(metrics)} IDs, {(len(rows) + per_page - 1) // per_page} sheets, {sum("error" in m for r in metrics for m in r["modes"])} render errors')
