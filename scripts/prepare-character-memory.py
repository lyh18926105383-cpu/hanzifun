"""Optimize already generated mnemonic stills; no semantic image editing."""
import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
COLLAB = ROOT / 'docs/hanzifun-rebuild/collaboration/character-visual-2026-11-26'
records = json.loads((COLLAB / 'IMAGE-PROMPTS.json').read_text())
baseline = json.loads((COLLAB / 'BASELINE.json').read_text())['images']
expected = {item['glyph']: item for item in baseline}
if len(records) != 23 or {item['glyph'] for item in records} != set(expected):
    raise ValueError('All 23 generated images must be present before publishing the manifest')
output = ROOT / 'public/site-assets/character-memory'
output.mkdir(parents=True, exist_ok=True)
sha = lambda value: hashlib.sha256(value).hexdigest()
images = []
for record in records:
    item = expected[record['glyph']]
    source = Path(record['source'])
    with Image.open(source) as original:
        image = original.convert('RGB')
        image.thumbnail((1024, 1024), Image.Resampling.LANCZOS)
        width, height = image.size
        full = output / (item['id'] + '.webp')
        small = output / (item['id'] + '-480.webp')
        image.save(full, 'WEBP', quality=82, method=6)
        thumb = image.copy()
        thumb.thumbnail((480, 480), Image.Resampling.LANCZOS)
        thumb.save(small, 'WEBP', quality=80, method=6)
    src = '/site-assets/character-memory/' + full.name
    images.append(dict(glyph=item['glyph'], src=src,
        srcset=f'/site-assets/character-memory/{small.name} 480w, {src} {width}w',
        alt=record['alt'], width=width, height=height,
        mnemonicSha256=sha(item['mnemonic'].encode()),
        sha256=sha(full.read_bytes()), smallSha256=sha(small.read_bytes()),
        generator='OpenAI built-in image_gen', generated=record.get('generated', '2026-11-26')))
    record['sourceSha256'] = sha(source.read_bytes())
    record['optimizedBytes'] = full.stat().st_size
    record['thumbnailBytes'] = small.stat().st_size
(ROOT / 'content/character-depth/visuals.json').write_text(
    json.dumps(dict(schemaVersion='hf-character-memory-v1', images=images), ensure_ascii=False, indent=2) + '\n')
(COLLAB / 'IMAGE-PROMPTS.json').write_text(json.dumps(records, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(dict(images=len(images), files=len(images)*2,
    bytes=sum(x['optimizedBytes']+x['thumbnailBytes'] for x in records),
    maxImageBytes=max(x['optimizedBytes'] for x in records)), indent=2))
