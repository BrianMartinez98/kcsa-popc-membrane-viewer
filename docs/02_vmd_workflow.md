# VMD workflow notes

The VMD tutorial workflow focused on basic molecular visualization skills:

- loading a molecular structure;
- rotating, translating, and scaling the scene;
- creating graphical representations;
- changing drawing styles such as Lines, VDW, Licorice, Tube, and NewCartoon;
- selecting molecular components using expressions such as `protein`, `water`, `resname POPC`, `resname POT`, and `resname CLA`;
- saving useful views and producing clean renderings.

## Core idea

A molecular system is easier to understand when it is separated into meaningful components:

| Component | Typical representation |
|---|---|
| Protein | Cartoon / NewCartoon |
| Lipids | Sticks / Licorice |
| Water | Lines or small transparent spheres |
| Ions | Spheres |

The web viewer reproduces this idea with 3Dmol.js buttons.

## Useful VMD selections

```tcl
protein
resname POPC
resname TIP3
resname POT
resname CLA
water and within 3 of protein
chain A
chain B
chain C
chain D
```
