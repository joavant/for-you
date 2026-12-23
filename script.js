// Génère les flocons (le CSS fait la chute).
const neige = document.getElementById("neige");
if (neige) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 42; i++) {
    const f = document.createElement("span");
    f.className = "flake";
    const taille = (0.18 + Math.random() * 0.42).toFixed(2) + "vmin";
    f.style.setProperty("--s", taille);
    f.style.setProperty("--duree", (9 + Math.random() * 11).toFixed(1) + "s");
    f.style.setProperty("--debut", (-Math.random() * 20).toFixed(1) + "s");
    f.style.setProperty("--derive", (Math.random() * 12 - 6).toFixed(1) + "vw");
    f.style.setProperty("--opacite", (0.4 + Math.random() * 0.5).toFixed(2));
    f.style.left = (Math.random() * 100).toFixed(1) + "%";
    frag.appendChild(f);
  }
  neige.appendChild(frag);
}
