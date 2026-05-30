# KcsA POPC Membrane Tutorial Viewer

![KcsA POPC membrane tutorial system](figures/kcsa_preview.png)

Interactive documentation for a pre-SMALP molecular visualization tutorial system: a KcsA potassium channel embedded in a POPC membrane with water and ions.

This repository presents the training workflow completed before the later SMALP/KCNE3 research work. It combines:

- an interactive browser-based molecular viewer using **3Dmol.js**;
- the final tutorial structure, `kcsa_popcwi.pdb`;
- notes about VMD visualization, molecular selections, and system interpretation;
- reusable code snippets for VMD-style molecular visualization;
- a clean GitHub Pages-ready layout.

> Note: the preview above is currently a static image. It can later be replaced with an animated GIF by saving the new file as `figures/kcsa_preview.gif` and changing the image link in this README.

## Interactive 3D viewer

After publishing the repo with GitHub Pages, the viewer will be available at:

```text
https://YOUR-GITHUB-USERNAME.github.io/kcsa-membrane-3dmol-viewer/
```

The page loads:

```text
public/kcsa_popcwi.pdb
```

and provides buttons to show:

- full system;
- protein only;
- protein surface;
- POPC membrane;
- water and ions;
- ions only;
- individual protein chains.

## How to test locally

Do not open `index.html` by double-clicking it, because the browser may block loading the PDB file.

From the repository folder, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## System summary

The included PDB contains approximately:

| Component | Count |
|---|---:|
| Total atoms | 45,781 |
| Protein chains | A, B, C, D |
| Protein residues | 103 per chain |
| POPC residues | 27 |
| TIP water molecules | 3,770 |
| Ions | 146 |

In the PDB file, the main residue names are:

| Component | Residue / chain labels |
|---|---|
| Protein | chains `A`, `B`, `C`, `D` |
| POPC membrane | `resname POP`, chain `L` |
| Water | `resname TIP`, chain `W` |
| Potassium ions | `resname POT` |
| Chloride ions | `resname CLA` |

Detailed counts are stored in:

```text
docs/system_summary.json
docs/system_summary.csv
```

## What this project demonstrates

This is not the final SMALP research project. This repository documents an earlier training/tutorial workflow focused on:

- loading and inspecting biomolecular structures;
- separating protein, membrane, water, and ions by molecular selection;
- understanding membrane-protein visualization;
- preparing clear visual documentation for computational biology work;
- building a lightweight interactive molecular viewer for GitHub Pages.

## Repository structure

```text
.
├── index.html
├── style.css
├── viewer.js
├── public/
│   └── kcsa_popcwi.pdb
├── figures/
│   ├── kcsa_preview.png
│   └── system_composition.svg
├── docs/
│   ├── 01_project_overview.md
│   ├── 02_vmd_workflow.md
│   ├── 03_system_components.md
│   ├── 04_code_snippets.md
│   ├── system_summary.csv
│   └── system_summary.json
├── scripts/
│   ├── python/
│   │   └── summarize_pdb.py
│   └── vmd/
│       └── kcsa_visualization.tcl
├── references/
│   └── README.md
└── source_materials/
    └── README.md
```

## Suggested GitHub repo description

```text
Interactive 3Dmol.js viewer and documentation for a KcsA POPC membrane tutorial system with water and ions.
```

## GitHub Pages setup

1. Upload this folder to a new GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/root`.
5. Save.
6. Open the generated GitHub Pages URL.
