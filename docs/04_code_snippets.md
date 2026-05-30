# Code snippets

## Run a local web server

Use this to test the 3D viewer locally:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## VMD loading command

```tcl
mol new kcsa_popcwi.pdb type pdb
```

## VMD representations

Protein:

```tcl
mol representation NewCartoon
mol color Structure
mol selection protein
mol addrep top
```

POPC membrane:

```tcl
mol representation Licorice 0.2 12 12
mol color Name
mol selection "resname POPC"
mol addrep top
```

Water:

```tcl
mol representation Lines
mol color Name
mol selection "resname TIP3"
mol addrep top
```

Ions:

```tcl
mol representation VDW 0.8 16
mol color Name
mol selection "resname POT CLA"
mol addrep top
```

## Python PDB summary

```bash
python scripts/python/summarize_pdb.py public/kcsa_popcwi.pdb
```
