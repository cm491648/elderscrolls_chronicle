"""Import the people's pictures (decisions/portraits-1, portraits-samples) from PNG originals.

    python -I scripts/import-people-art.py portraits <dir with <person-id>.png>
    python -I scripts/import-people-art.py covers <dir with <topic-id>.png>
    python -I scripts/import-people-art.py plates <dir with <plate-id>.png and captions.json>

portraits: public/portraits/<id>-320.webp and <id>-640.webp, and src/content/portraits.json ([{id, width, height}],
the 640 file's size). Only people with a biography.
covers: the same for topics, in public/topic-covers and src/content/topic-covers.json.
plates: public/bio-plates/<id>.webp (1200 wide), <id>-960.webp and <id>-640.webp, and src/content/bio-plates.json
([{id, person, width, height, caption: {en, zh-tw}}]); captions.json maps each plate id to {person, en, zh-tw}.
The biography's chapter marked `plate: true` shows it. A plate drawn for a topic has `topic` in place of `person`;
topics name the plates they show (`plate: <plate-id>`).
Both merge into the JSON already there (an id in the folder replaces its entry). The PNGs stay where they are (not in
git). Quality steps down from 80 only when a file would exceed its size budget (tests/unit/people-art.test.ts).
Requires Python 3 with Pillow. Run from the repo root.
"""
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path.cwd()
BIOS = {p.stem for p in (ROOT / 'src/content/biographies/en').glob('*.md')}
TOPICS = {p.stem for p in (ROOT / 'src/content/topics/en').glob('*.md')}
BUDGET_KB = {320: 40, 640: 120, 960: 200, 1200: 300}


def save(im, out, width):
    h = round(im.height * width / im.width)
    small = im.resize((width, h), Image.LANCZOS)
    q = 80
    small.save(out, 'WEBP', quality=q, method=6)
    while out.stat().st_size / 1024 >= BUDGET_KB[width] and q > 60:
        q -= 2
        small.save(out, 'WEBP', quality=q, method=6)
    print(f'{out.relative_to(ROOT)}  {width}x{h}  {out.stat().st_size // 1024} KB' + (f'  (quality {q})' if q != 80 else ''))
    return width, h


def merge(data, entries):
    added = {e['id'] for e in entries}
    old = json.loads(data.read_text(encoding='utf-8')) if data.exists() else []
    out = sorted([e for e in old if e['id'] not in added] + entries, key=lambda e: e['id'])
    data.write_text(json.dumps(out, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f'{len(out)} entries -> {data.relative_to(ROOT)}')


def portraits(src, folder='portraits', known=BIOS):
    out_dir = ROOT / 'public' / folder
    out_dir.mkdir(parents=True, exist_ok=True)
    entries = []
    for png in sorted(src.glob('*.png')):
        pid = png.stem
        if pid not in known:
            sys.exit(f'{png.name}: no biography or topic with id {pid}')
        im = Image.open(png).convert('RGB')
        save(im, out_dir / f'{pid}-320.webp', 320)
        w, h = save(im, out_dir / f'{pid}-640.webp', 640)
        entries.append({'id': pid, 'width': w, 'height': h})
    merge(ROOT / f'src/content/{folder}.json', entries)


def covers(src):
    portraits(src, 'topic-covers', TOPICS)


def plates(src):
    out_dir = ROOT / 'public/bio-plates'
    out_dir.mkdir(parents=True, exist_ok=True)
    captions = json.loads((src / 'captions.json').read_text(encoding='utf-8'))
    entries = []
    for png in sorted(src.glob('*.png')):
        pid = png.stem
        cap = captions.get(pid)
        if not cap or not cap.get('en') or not cap.get('zh-tw'):
            sys.exit(f'{pid}: caption missing in captions.json')
        owner = 'topic' if 'topic' in cap else 'person'
        if cap.get(owner) not in (TOPICS if owner == 'topic' else BIOS):
            sys.exit(f'{pid}: captions.json needs a person with a biography, or a topic')
        im = Image.open(png).convert('RGB')
        for width, suffix in ((1200, ''), (960, '-960'), (640, '-640')):
            w, h = save(im, out_dir / f'{pid}{suffix}.webp', width)
            if width == 1200:
                size = (w, h)
        entries.append({'id': pid, owner: cap[owner], 'width': size[0], 'height': size[1],
                        'caption': {'en': cap['en'], 'zh-tw': cap['zh-tw']}})
    missing = sorted(set(captions) - {e['id'] for e in entries})
    if missing:
        sys.exit(f'captions without an image: {missing}')
    merge(ROOT / 'src/content/bio-plates.json', entries)


kind, folder = sys.argv[1], Path(sys.argv[2])
{'portraits': portraits, 'covers': covers, 'plates': plates}[kind](folder)
