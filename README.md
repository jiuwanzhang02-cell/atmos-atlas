# Atmos Atlas

[Explore the live atlas](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/)

An English-language reference for atmospheric science. Browse journal figures by topic, format, journal or publisher. Open a figure to inspect its caption, source, sampled colours and suggested palettes. The reference sections include definitions, climate indices, extreme events and research methods with equations and citations.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory docs` and open http://localhost:8000/. No build step is required.

## Publish on GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select your default branch and **/docs**, then save. Keep the folder structure intact. Only the contents of docs are served.

## Maintain the gallery

This repository is a standalone snapshot. The original site's scheduled review does not sync to GitHub.

- Run `python3 weekly.py check` to check image references and metadata.
- Run `python3 weekly.py > candidates.jsonl` to discover recent open papers. Use `python3 sources.py` to look for additional sources. These tools use Python 3 and curl.
- Review each paper, its licence and individual figure credits. Exclude restricted third-party material, duplicates and retracted work. For selected PMC figures, create a JSON array of objects with id, name, tags, topics and forms using the existing vocabulary in docs/data.js.
- Install Pillow for imports. Run `python3 weekly.py add selection.json`, check the new files and update the data.js cache version in docs/index.html. Validate with `python3 weekly.py check` before committing.

## Credits and reuse

See the paper DOI, authors, figure number, original link and licence in each figure's details and in docs/data.js. Cite the paper and figure, link to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) where applicable and describe modifications. Check individual credit lines for exceptions. Some images have been extracted from PDFs or converted to JPEG. Website code and third-party materials have separate rights.

KaTeX is bundled with its [licence](docs/math/LICENSE). Gallery design inspired by [SCI Figure Gallery](https://github.com/Chutj/sci-figure-gallery).
