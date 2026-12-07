# O-Bench Project Website (AAAI 2027)

Static project homepage for **Beyond the Visible: Benchmarking and Improving Occlusion Perception in Multimodal Large Language Models** (AAAI 2027).

- **Paper (arXiv)**: https://arxiv.org/abs/2508.04059
- **Dataset (Hugging Face)**: https://huggingface.co/datasets/dreamerliu/O-Bench

## Structure
- `index.html`: Single-page static website (100% offline / `file://` compatible, zero build step).
- `assets/css/style.css`: Warm editorial minimalist stylesheet (Apple × Anthropic inspired palette).
- `assets/js/data.js`: Paper Fig. 2 showcase items, quarterly release metadata, and 37-MLLM leaderboard.
- `assets/js/main.js`: Interactive drag-to-reveal comparison, quarterly frontier evolution chart, and sortable leaderboard.
- `assets/img/fig2/`: Pixel-aligned occluded & unoccluded image pairs for all five Fig. 2 tasks (`BRI`, `OI`, `GD`, `GR`, `ORE`).

## Local Preview & GitHub Pages
- Open `index.html` directly in any modern browser, or run `python3 -m http.server 8000` in this folder.
- Deploy to GitHub Pages by pushing this directory to the root (or `docs/`) of your repository, then enabling **Settings → Pages → Deploy from a branch (`main` / root)**.
