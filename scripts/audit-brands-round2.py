"""Render every round-2 mark in mono/light/dark; reject empty/unsafe SVGs and aliases.
Run: python scripts/audit-brands-round2.py (cairosvg + Pillow installed).
The report/contact sheets are scratch evidence, not checked-in build artifacts.
"""
import json, re, io, subprocess, collections
from pathlib import Path
import cairosvg
from PIL import Image, ImageDraw
root=Path(__file__).resolve().parents[1]
folder=root/'packages/ui/icons/brand'
b=json.loads((folder/'brands.json').read_text())['brands']
base=json.loads((root/'scripts/brands-round2-base.json').read_text())['brands']
new={k:v for k,v in b.items() if k not in base}
out=root/'artifacts/brand-round2';out.mkdir(parents=True,exist_ok=True)
taken={};errors=[];rows=[];tiles=[]
for k,v in b.items():
    for alias in [k,*v.get('aliases',[])]:
        a=alias.casefold().strip()
        if a in taken and taken[a]!=k: errors.append(f'alias collision {a}: {taken[a]}, {k}')
        taken[a]=k
assert len([k for k in b if k=='toss'])==1
assert not any(v['category'] in ['streaming','media'] for v in new.values())
for k,v in new.items():
    stats={};tile=Image.new('RGB',(324,126),'#eeeeee');draw=ImageDraw.Draw(tile)
    draw.text((4,108),k,fill='black')
    for j,(mode,bg,fg) in enumerate([('mono','white','#111111'),('color','white','#111111'),('color','#1c1c1e','white')]):
        raw=(folder/mode/f'{k}.svg').read_text()
        if re.search(r'<(?:image|text|script)\b|data:image|(?:href|src)="https?:',raw):errors.append(f'unsafe SVG {k}/{mode}')
        raw=raw.replace('currentColor',fg)
        try:
            im=Image.open(io.BytesIO(cairosvg.svg2png(bytestring=raw.encode(),output_width=96,output_height=96))).convert('RGBA')
            box=im.getchannel('A').getbbox()
            if not box:errors.append(f'empty {k}/{mode}')
            stats[mode]=box
            tile.paste(Image.new('RGB',(108,104),bg),(j*108,0));tile.paste(im,(j*108+6,4),im)
        except Exception as e:errors.append(f'render {k}/{mode}: {e}')
    rows.append({'id':k,'source':v['mono'],'rendered':stats});tiles.append(tile)
for p,start in enumerate(range(0,len(tiles),63)):
    subset=tiles[start:start+63];sheet=Image.new('RGB',(324*7,126*9),'#dddddd')
    for i,tile in enumerate(subset):sheet.paste(tile,((i%7)*324,(i//7)*126))
    sheet.save(out/f'contact-{p+1}.png')
report={'brands':len(b),'added':len(new),'categories':dict(collections.Counter(v['category'] for v in new.values())),'toss':1,'errors':errors,'renders':rows}
(out/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!='renders'},ensure_ascii=False))
assert not errors,errors
