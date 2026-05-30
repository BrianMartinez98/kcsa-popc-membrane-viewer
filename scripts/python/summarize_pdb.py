#!/usr/bin/env python3
"""Small PDB summary script for membrane-protein tutorial structures."""

from __future__ import annotations

import sys
from collections import Counter, defaultdict
from pathlib import Path

AA = set("""
ALA ARG ASN ASP CYS GLN GLU GLY HIS HSE HSD HSP ILE LEU LYS MET PHE PRO SER THR TRP TYR VAL
""".split())


def summarize(path: Path) -> None:
    res_atom_counts = Counter()
    chain_atom_counts = Counter()
    residue_ids = defaultdict(set)
    protein_residue_ids = defaultdict(set)

    with path.open(errors="ignore") as handle:
        for line in handle:
            if not line.startswith(("ATOM", "HETATM")):
                continue
            resn = line[17:21].strip()
            chain = line[21].strip() or "_"
            resid = line[22:26].strip()
            res_atom_counts[resn] += 1
            chain_atom_counts[chain] += 1
            residue_ids[resn].add((chain, resid))
            if resn in AA:
                protein_residue_ids[chain].add((resn, resid))

    print(f"File: {path}")
    print(f"Total atoms: {sum(res_atom_counts.values()):,}")
    print("\nResidue counts:")
    for resn, ids in sorted(residue_ids.items()):
        print(f"  {resn:>4}: {len(ids):>6} residues, {res_atom_counts[resn]:>7} atoms")

    print("\nProtein chains:")
    for chain, ids in sorted(protein_residue_ids.items()):
        print(f"  Chain {chain}: {len(ids)} residues, {chain_atom_counts[chain]} atoms")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python summarize_pdb.py path/to/file.pdb")
        sys.exit(1)
    summarize(Path(sys.argv[1]))
