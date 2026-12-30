# Atmos Atlas

**[Browse the gallery](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#home) · [Explore definitions](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#definitions) · [Study research methods](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#methods)**

Atmos Atlas is an English-language field guide to atmospheric science. Find out how a paper visualizes a circulation pattern, check the definition of a climate index, or trace a diagnostic equation to its source.

| Figures | Papers | Journals | Definitions | Methods |
| ---: | ---: | ---: | ---: | ---: |
| 815 | 591 | 17 | 210 | 13 |

## Selected figures

| Rossby wave activity during heatwaves | Spatial patterns of drought recovery |
| :---: | :---: |
| [![Wave activity flux and streamfunction anomalies](docs/PMC12095606-4.jpg)](https://doi.org/10.1038/s41467-025-60104-w) | [![Spatial patterns of drought recovery in the Northern Hemisphere](docs/s41558-022-01584-2-2.jpg)](https://doi.org/10.1038/s41558-022-01584-2) |
| [Wang et al. (2025), *Nature Communications*, Fig. 4](https://doi.org/10.1038/s41467-025-60104-w) | [Li et al. (2023), *Nature Climate Change*, Fig. 2](https://doi.org/10.1038/s41558-022-01584-2) |

Both figures are shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The second image was converted to JPEG. Select either image to read the paper.

## Explore the atlas

### Gallery

Combine **24 topics** with **22 figure formats**, then narrow the results by publisher or journal. For example, choose **Heatwaves** and **Wave activity flux** to see how researchers show wave propagation during heat extremes. Open a figure to inspect the caption, follow the DOI, sample HEX colours, or copy a suggested palette. Bookmarks stay in your browser.

Browse [Nature Climate Change](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#home/ncc), [Nature Geoscience](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#home/ngeo), [Nature Water](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#home/nwater) or [PNAS](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#home/pnas). Search for journal abbreviations such as `JC`, `CD`, `JGRA` and `ERL`, an author, or a DOI.

### Definitions

Compare definitions and calculation conventions for [Arctic Oscillation](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#definitions/idx68), [Indian Ocean Dipole](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#definitions/idx113) and other climate indices. Review the thresholds and time windows used to identify [heatwaves](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#definitions/heatwave), [flash droughts](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#definitions/flashdrought) and [hydroclimate whiplash](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#definitions/whiplash).

### Methods

The methods library includes **33 equations** with copyable LaTeX, calculation steps, assumptions and references. Try changing the number of retained modes in [EOF analysis](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#methods/eof), interpreting confidence intervals in [optimal fingerprinting](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#methods/fingerprint), or following the [Takaya–Nakamura wave activity flux](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/#methods/tn) calculation.

## Run locally

```bash
git clone https://github.com/jiuwanzhang02-cell/atmos-atlas.git
cd atmos-atlas
python3 -m http.server 8000 --directory docs --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). The site uses static HTML, CSS and JavaScript with bundled KaTeX. No build step or API key is required.

## Repository guide

| Path | Contents |
| --- | --- |
| [docs/](docs/) | Website, figures, styles and browser scripts |
| [docs/data.js](docs/data.js) | Figure metadata, DOIs, source URLs and licence records |
| [docs/entries.js](docs/entries.js) | Definitions, climate indices and extreme events |
| [docs/library.js](docs/library.js) | Methods, equations and bibliography |
| [weekly.py](weekly.py) and [sources.py](sources.py) | Literature discovery, reviewed imports and gallery checks |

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
