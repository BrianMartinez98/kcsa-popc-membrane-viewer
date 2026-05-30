let viewer;
let modelLoaded = false;

const proteinResidues = [
  "ALA", "ARG", "ASN", "ASP", "CYS", "GLN", "GLU", "GLY", "HIS", "HSE", "HSD", "HSP",
  "ILE", "LEU", "LYS", "MET", "PHE", "PRO", "SER", "THR", "TRP", "TYR", "VAL"
];
const lipidResidues = ["POP", "POPC"]; // POP is the POPC residue name used in kcsa_popcwi.pdb
const waterResidues = ["TIP", "TIP3", "SOL", "WAT", "HOH"]; // TIP is the water residue name used in kcsa_popcwi.pdb
const ionResidues = ["POT", "CLA", "SOD", "NA", "CL", "K"];

function setStatus(text) {
  const el = document.getElementById("load-status");
  if (el) el.textContent = text;
}

function initViewer() {
  viewer = $3Dmol.createViewer("viewer", { backgroundColor: "white" });

  fetch("public/kcsa_popcwi.pdb")
    .then(response => {
      if (!response.ok) throw new Error("Could not load PDB file");
      return response.text();
    })
    .then(data => {
      viewer.addModel(data, "pdb");
      modelLoaded = true;
      setStatus("Loaded: kcsa_popcwi.pdb");
      showFullSystem();
    })
    .catch(error => {
      console.error(error);
      setStatus("Error loading structure");
      document.getElementById("viewer").innerHTML =
        "<p style='padding:20px'>Could not load <code>public/kcsa_popcwi.pdb</code>. Run this through a local server, not by double-clicking index.html.</p>";
    });
}

function clearScene() {
  if (!modelLoaded) return;
  viewer.setStyle({}, {});
  viewer.removeAllLabels();
  viewer.removeAllSurfaces();
}

function renderAndZoom(selection = {}) {
  viewer.zoomTo(selection);
  viewer.render();
}

function showFullSystem() {
  clearScene();

  viewer.setStyle({ resn: proteinResidues }, {
    cartoon: { color: "spectrum", thickness: 0.45 }
  });

  viewer.setStyle({ resn: lipidResidues }, {
    stick: { radius: 0.14, colorscheme: "Jmol" }
  });

  // Water is deliberately faint in the full view so the membrane/protein remain readable.
  viewer.setStyle({ resn: waterResidues }, {
    sphere: { radius: 0.16, color: "lightblue", opacity: 0.15 }
  });

  viewer.setStyle({ resn: ionResidues }, {
    sphere: { radius: 0.45, colorscheme: "Jmol" }
  });

  renderAndZoom();
}

function showProtein() {
  clearScene();
  viewer.setStyle({ resn: proteinResidues }, {
    cartoon: { color: "spectrum", thickness: 0.55 }
  });
  renderAndZoom({ resn: proteinResidues });
}

function showProteinSurface() {
  clearScene();
  viewer.setStyle({ resn: proteinResidues }, {
    cartoon: { color: "spectrum", thickness: 0.35 }
  });
  viewer.addSurface($3Dmol.SurfaceType.VDW, {
    opacity: 0.35,
    color: "white"
  }, { resn: proteinResidues });
  renderAndZoom({ resn: proteinResidues });
}

function showMembrane() {
  clearScene();
  viewer.setStyle({ resn: lipidResidues }, {
    stick: { radius: 0.17, colorscheme: "Jmol" }
  });
  renderAndZoom({ resn: lipidResidues });
}

function showWaterIons() {
  clearScene();
  viewer.setStyle({ resn: waterResidues }, {
    sphere: { radius: 0.22, color: "lightblue", opacity: 0.38 }
  });
  viewer.setStyle({ resn: ionResidues }, {
    sphere: { radius: 0.55, colorscheme: "Jmol" }
  });
  renderAndZoom({ resn: waterResidues.concat(ionResidues) });
}

function showIonOnly() {
  clearScene();
  viewer.setStyle({ resn: ionResidues }, {
    sphere: { radius: 0.75, colorscheme: "Jmol" }
  });
  renderAndZoom({ resn: ionResidues });
}

function showChain(chainId) {
  clearScene();
  viewer.setStyle({ chain: chainId, resn: proteinResidues }, {
    cartoon: { color: "spectrum", thickness: 0.65 }
  });
  viewer.addLabel(`Protein chain ${chainId}`, {
    fontColor: "white",
    backgroundColor: "black",
    fontSize: 14,
    position: { x: 0, y: 0, z: 0 }
  });
  renderAndZoom({ chain: chainId, resn: proteinResidues });
}

function resetView() {
  if (!modelLoaded) return;
  viewer.zoomTo();
  viewer.render();
}

window.addEventListener("load", initViewer);
