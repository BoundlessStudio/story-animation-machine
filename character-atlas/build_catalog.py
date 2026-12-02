"""Build the gallery from the character folders produced by the story pipeline."""

import argparse
import json
import re
from pathlib import Path
from PIL import Image

DIST = Path(__file__).resolve().parent / "dist"
ROW = re.compile(r"^\| ([^|]+?) \| \[([^\]]+)\]\(([^/()]+\.png)\) \| (.*?) \|$")


def prepare_story(index):
    folder = index.parent
    slug = folder.parent.name
    lines = index.read_text(encoding="utf-8-sig").splitlines()
    title = lines[0].removeprefix("# ").removesuffix(" character references")
    story = {"id": slug, "title": title, "characters": []}
    dest = DIST / "sheets" / slug
    dest.mkdir(parents=True, exist_ok=True)
    linked = set()
    identities = set()
    for line in lines:
        match = ROW.fullmatch(line.strip())
        if not match:
            continue
        name, label, filename, note = match.groups()
        if filename in linked:
            raise ValueError(f"Duplicate reference in {index}: {filename}")
        linked.add(filename)
        key = Path(filename).stem
        # Older indexes also list scene sheets. Only the unsuffixed file is canonical.
        identity, separator, _ = key.partition("--")
        identities.add(identity)
        if separator:
            continue
        source = folder / filename
        full = dest / (key + ".webp")
        thumb = dest / (key + ".portrait.webp")
        with Image.open(source) as image:
            w, h = image.size
            if not full.exists() or source.stat().st_mtime > full.stat().st_mtime:
                image.convert("RGB").save(full, quality=92, method=4)
            if not thumb.exists() or source.stat().st_mtime > thumb.stat().st_mtime:
                crop = image.crop(
                    (int(w * 0.12), int(h * 0.065), int(w * 0.38), int(h * 0.55))
                )
                crop.thumbnail((430, 430))
                crop.save(thumb, quality=86)
        story["characters"].append({"id": key, "name": name, "label": label, "note": note})
    if not linked or linked != {p.name for p in folder.glob("*.png")}:
        raise ValueError(f"Unindexed or missing character sheets in {folder}")
    missing = identities - {character["id"] for character in story["characters"]}
    if missing:
        raise ValueError(f"Missing main reference for {sorted(missing)} in {folder}")
    cover = DIST / "covers" / (slug + ".webp")
    story["cover"] = (
        (
            cover
            if cover.exists()
            else dest / (story["characters"][0]["id"] + ".portrait.webp")
        )
        .relative_to(DIST)
        .as_posix()
    )
    return story


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "stories", nargs="?", type=Path, default=Path.home() / "stories"
    )
    stories_root = parser.parse_args().stories
    stories = [
        prepare_story(p) for p in sorted(stories_root.glob("*/characters/README.md"))
    ]
    if not stories:
        raise SystemExit(f"No indexed character sheets in {stories_root}")
    data = json.dumps(stories, ensure_ascii=False, separators=(",", ":"))
    temp = DIST / "catalog.js.tmp"
    temp.write_text("window.ATLAS = " + data + ";\n", encoding="utf-8")
    temp.replace(DIST / "catalog.js")
    # These are generated exports from the former multi-appearance gallery.
    for alternate in (DIST / "sheets").glob("*/*--*.webp"):
        alternate.unlink()
    print(f"Built catalog for {len(stories)} stories.")
