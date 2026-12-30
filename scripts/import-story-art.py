"""Import the story maps' pictures (topic pages; docs/superpowers/specs/2026-12-29-topic-story-map-design.md).

    python -I scripts/import-story-art.py maps <dir with <layer>.png>
    python -I scripts/import-story-art.py faces <dir with <person-id>/<person-id>.png> <person-id> [...]

maps: public/story-maps/<layer>.webp, 1536 x 1024. Each was painted separately, so their seas are first brought to one
blue: the map fades from one to the next. Where each lies is STORY_LAYERS in src/lib/story-map.ts.
faces: public/story-maps/faces/<id>.webp, the head cut from the portrait for the round marks on the map. FACES says
where: the whole headdress must be inside the circle, so a crop may begin above the picture (filled with white).
Requires Python 3 with Pillow and numpy. Run from the repo root.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path.cwd() / 'public/story-maps'
SEA = np.array([101, 121, 141])
# centre x, top (share of the height) and side (share of the width) of the square around the head
FACES = {
    'almalexia': (.44, -.03, .62), 'dagoth-ur': (.49, -.02, .55), 'nerevar': (.44, -.03, .62), 'nerevarine': (.52, 0, .45),
    'sotha-sil': (.525, -.015, .52), 'vivec': (.485, .125, .42), 'alessia': (.41, .03, .42), 'harald': (.435, .07, .46),
    'jurgen-windcaller': (.40, .07, .46), 'olaf-one-eye': (.52, .06, .42), 'pelinal-whitestrake': (.56, .04, .46), 'reman': (.5, .02, .5),
    'wulfharth': (.45, .07, .42), 'ysgramor': (.53, .13, .40), 'dumac': (.385, -.05, .55), 'alduin': (.45, -.01, .74),
    'mannimarco': (.5, .09, .45), 'tiber-septim': (.41, -.06, .5), 'uriel-septim-vii': (.43, .01, .56), 'jagar-tharn': (.49, .083, .5),
    'mankar-camoran': (.44, .02, .48), 'martin-septim': (.55, .035, .46), 'mehrunes-dagon': (.52, .118, .46), 'titus-mede-ii': (.40, .09, .42),
    'ulfric-stormcloak': (.485, .07, .42), 'last-dragonborn': (.485, .115, .43), 'ayrenn': (.425, .015, .46), 'cyrus': (.49, .035, .42),
}


def maps(src):
    OUT.mkdir(parents=True, exist_ok=True)
    for png in sorted(src.glob('*.png')):
        a = np.asarray(Image.open(png).convert('RGB').resize((1536, 1024), Image.LANCZOS)).astype(float)
        blue = a[..., 2] - a[..., 0]
        sea = np.clip((blue - 8) / 16, 0, 1)[..., None]
        a += sea * (SEA - a[blue > 24].mean(0))
        if png.stem == 'tamriel':  # its south was painted paler than the other two
            a += (1 - sea) * np.array([-9, -14, -24]) * np.clip((np.arange(1024)[:, None, None] - 150) / 250, 0, 1)
        out = OUT / f'{png.stem}.webp'
        for q in (84, 80, 76):  # under the 500 KB that tests/unit/story-map.test.ts allows
            Image.fromarray(np.clip(a, 0, 255).astype("uint8")).save(out, quality=q, method=6)
            if out.stat().st_size < 490 * 1024:
                break
        print(out.name, out.stat().st_size // 1024, 'KB')


def faces(src, ids):
    (OUT / 'faces').mkdir(parents=True, exist_ok=True)
    for i in ids:
        im = Image.open(src / i / f'{i}.png').convert('RGB')
        x, y, w = FACES[i]
        side = round(im.width * w)
        cut = Image.new('RGB', (side, side), 'white')
        cut.paste(im, (-round(im.width * x - side / 2), -round(im.height * y)))
        out = OUT / 'faces' / f'{i}.webp'
        cut.resize((176, 176), Image.LANCZOS).save(out, quality=86, method=6)
        print(out.name, out.stat().st_size // 1024, 'KB')


kind, folder, *ids = sys.argv[1:]
maps(Path(folder)) if kind == 'maps' else faces(Path(folder), ids)
