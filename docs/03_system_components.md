# System components

The uploaded structure is a membrane-protein tutorial system.

## Protein

The protein appears as four chains:

```text
A, B, C, D
```

Each chain contains 103 protein residues in the parsed PDB file.

## Membrane

The membrane component is represented by POPC lipid residues.

```text
resname POPC
```

## Water

Water is represented with TIP3 residues.

```text
resname TIP3
```

## Ions

The ion residues in this file are:

```text
POT
CLA
```

These correspond to potassium and chloride ion labels in the structure file.

## Why this matters

In a membrane-protein model, the protein alone is not the full system. The surrounding lipids, water, and ions are part of the molecular environment. Showing them separately helps explain what was built and why the final structure is more than a static protein image.
