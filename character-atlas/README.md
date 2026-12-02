# Character Atlas

The gallery displays one main reference per character from `~/stories/<story>/characters/<character>.png`. Each sheet shows the same look from the front and back. The cast index and gallery carry the names and story notes so the artwork stays text-free.

## View locally

Open `dist/index.html`, or run `python -m http.server 4387 --bind 127.0.0.1 --directory dist` from this folder and visit `http://127.0.0.1:4387/`.

## Refresh the gallery

Run `python build_catalog.py` with Pillow installed. It reads the published story indexes, exports the unsuffixed main sheet and portrait for each character, and omits archived artwork. Old appearance links open the character’s main sheet. To import a different collection, pass its stories directory as the first argument. Optional covers in `dist/covers/<story>.webp` come from the storytelling-machine cover catalog.
