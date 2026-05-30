# VMD visualization script for kcsa_popcwi.pdb
# Usage inside VMD Tk Console:
#   source scripts/vmd/kcsa_visualization.tcl

mol delete all
mol new public/kcsa_popcwi.pdb type pdb waitfor all

# Remove default representation
mol delrep 0 top

# Protein cartoon
mol representation NewCartoon 0.35 10 4.1
mol color Structure
mol selection protein
mol material Opaque
mol addrep top

# POPC membrane
mol representation Licorice 0.15 12 12
mol color Name
mol selection "resname POPC"
mol material Opaque
mol addrep top

# Water, faint lines
mol representation Lines 1.0
mol color Name
mol selection "resname TIP3"
mol material Transparent
mol addrep top

# Ions
mol representation VDW 0.8 16
mol color Name
mol selection "resname POT CLA"
mol material Opaque
mol addrep top

# Display settings
display projection Orthographic
display depthcue off
axes location Off
color Display Background white

puts "Loaded KcsA POPC membrane tutorial system."
puts "Selections used: protein, resname POPC, resname TIP3, resname POT CLA."
