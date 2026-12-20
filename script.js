// ===== Données de la carte =====
const COMPOSE = [
  { titre: "Toppings classiques", items: [
    "Noix de coco râpée", "Copeaux de chocolat", "Copeaux de chocolat blanc", "Vermicelles multicolores"] },
  { titre: "Toppings sweet", items: ["Granola", "Lotus", "M&M's", "Oreo"] },
  { titre: "Toppings premium", items: [
    "Banane", "Fraise", "Bam's", "Mars", "Ferrero Rocher", "Kinder Bueno", "Bueno White",
    "Bounty", "Daim", "Smarties", "M&M's peanuts", "Maltesers", "Brownie"] },
  { titre: "Coulis", items: [
    "Chocolat", "Chocolat blanc", "Caramel salé", "Fruits rouges", "Noisette", "Pistache", "Nutella"] },
  { titre: "Extras", items: ["Chantilly", "Sundizz", "Boule de glace"] }
];

const CATEGORIES = [
  { icone: "🧇", titre: "Gaufres", accroche: "Chaudes et croustillantes",
    intro: "Choisissez votre gaufre, puis ajoutez toppings, coulis et extras.", groupes: COMPOSE },
  { icone: "🥞", titre: "Crêpes", accroche: "Fines et gourmandes",
    intro: "Choisissez votre crêpe, puis ajoutez toppings, coulis et extras.", groupes: COMPOSE },
  { icone: "🥐", titre: "Croissants", accroche: "Garnis à votre goût",
    intro: "Choisissez votre croissant, puis ajoutez toppings, coulis et extras.", groupes: COMPOSE },
  { icone: "⭐", titre: "Signatures", accroche: "Nos recettes maison",
    intro: "À commander en gaufre, en croissant ou en crêpe.",
    groupes: [{ titre: "Les recettes", cartes: [
      { nom: "La Gourmande", desc: "Mars et Daim, nappage Nutella et caramel beurre salé, chantilly" },
      { nom: "Fraizz", prix: "7 €", desc: "Fraises, éclats de spéculoos, nappage chocolat blanc, chantilly" },
      { nom: "Nutella Coco", desc: "Nutella, copeaux de noix de coco, chantilly" },
      { nom: "Bueno Mix Bass", desc: "Kinder Bueno, copeaux de chocolat, nappage noisette, chantilly" },
      { nom: "M&M's World", desc: "Pâte fourrée de M&M's, éclats de M&M's crispy et peanuts, nappage chocolat, chantilly" }
    ] }] },
  { icone: "🍨", titre: "Waff' Ice", accroche: "Coupes glacées et boules",
    intro: "Nos coupes glacées et nos boules de glace.",
    groupes: [
      { titre: "Les coupes", cartes: [
        { nom: "Blanche Neige", prix: "7 €", desc: "Vanille, chocolat blanc, chantilly, copeaux de chocolat, coulis chocolat" },
        { nom: "Crazy Peanuts", prix: "8 €", desc: "Chocolat cacahuète, vanille, chocolat blanc, Ferrero Rocher, chantilly" },
        { nom: "Chérie Coco", prix: "8 €", desc: "Coco choco, chocolat blanc crunchy, noix de coco, Bounty, chantilly" },
        { nom: "Candy Love", prix: "8 €", desc: "Licorne, bubble gum, barbe à papa, fraises Tagada, Bam's, coulis fruits rouges" },
        { nom: "Mars Attack", desc: "Vanille et caramel salé, Mars, copeaux de chocolat, nappage caramel salé" },
        { nom: "Banana Split", desc: "Banane, glace vanille, chocolat et fraise, chantilly, brisure d'Oreo" },
        { nom: "Tropique", desc: "Glace passion, mangue et melon, chantilly, coulis de fruits rouges" },
        { nom: "Fraise Melba", desc: "Fraise, glace vanille et fraise, chantilly, copeaux de chocolat blanc" }
      ] },
      { titre: "Boules de glace", cartes: [
        { nom: "1 boule", prix: "2,50 €" },
        { nom: "2 boules", prix: "4 €" },
        { nom: "3 boules", prix: "5 €" }
      ] }
    ] },
  { icone: "🥤", titre: "Boissons", accroche: "Smoothies, chaud et softs",
    intro: "Milkshakes de 6,50 € à 7 € selon la recette.",
    groupes: [
      { titre: "Smoothies (33 cl 4 €, 50 cl 5 €)", cartes: [
        { nom: "Strawberry Split", desc: "Fraise, banane, papaye, cerise" },
        { nom: "Berry Passion", desc: "Framboise, myrtille, banane" },
        { nom: "Mango Paradise", desc: "Mangue, fruit de la passion, ananas, citron" },
        { nom: "Tropi-Colada", desc: "Banane, noix de coco, ananas" },
        { nom: "Caribbean Kiss", desc: "Melon, fraise, mangue, citron" }
      ] },
      { titre: "Boissons chaudes", cartes: [
        { nom: "Double expresso", prix: "2 €" },
        { nom: "Thé", prix: "1,50 €" },
        { nom: "Chocolat chaud", prix: "2 €" }
      ] },
      { titre: "Softs et sirops", cartes: [
        { nom: "Softs", prix: "2 €" },
        { nom: "Red Bull", prix: "3 €" },
        { nom: "Cristaline", prix: "1,50 €" },
        { nom: "Sirops", prix: "2 €", desc: "Fraise, cerise, grenadine, framboise, pêche, menthe, citron, fruit de la passion kiwi" }
      ] }
    ] }
];

// Coups de cœur affichés sous les cartes (noms exacts de la carte ci-dessus)
const COUPS_DE_COEUR = ["Fraizz", "Candy Love", "Crazy Peanuts", "Blanche Neige"];

// ⚠️ Avis d'exemple : remplacez-les par de vrais avis de vos clients (Google, Instagram...)
const AVIS = [
  { nom: "Camille", note: 5, texte: "Accueil chaleureux et familial. L’endroit est au calme et propre, la carte est variée et les produits sont de qualité. Le rapport qualité/prix est au rendez-vous, les quantités sont généreuses. Je suis venue avec ma nièce pour tester la Dubaï cup et nous reviendrons car elle est juste incroyable !!! Foncez les yeux fermés!" },
  { nom: "Yanis", note: 5, texte: "Je suis passé hier soir avec mes 3copines, je conseille fortement les waffles sont excellentes." },
  { nom: "Sarah", note: 5, texte: "Rapport qualité prix imbattable sur le marché serveur incroyable nourriture délicieuse vous pouvez y aller les yeux fermés . Au top 🙏❤️" },
  { nom: "Lucas", note: 5, texte: "Une pépite !!!! Les crêpes sont délicieuses, les prix très abordables et l’accueil est impeccable. Souriante, chaleureuse, elle crée un moment vraiment agréable du début à la fin. L’endroit est cosy, on s’y sent bien tout de suite. Je lui souhaite beaucoup de clients, elle le mérite amplement.❤️❤️❤️" },
  { nom: "Inès", note: 5, texte: "Service excellent, rapide et très agréable. Les plats étaient préparés avec soin et d’une qualité remarquable. Je recommande à 1000 % !!" },
  { nom: "Mehdi", note: 4, texte: "Serveuse très acceuillante, à l’écoute des clients et très professionnelle." }
];

// Note générale : laissez null pour la calculer avec les avis ci-dessus,
// ou mettez vos vrais chiffres Google, par exemple { note: 4.8, total: 126 }
const NOTE_GLOBALE = null;

// ===== Outils =====
function el(tag, classe, texte) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

// ===== Cartes principales =====
const conteneur = document.getElementById("cartes");
const dialog = document.getElementById("detail");

CATEGORIES.forEach((cat) => {
  const bouton = el("button", "card");
  bouton.type = "button";
  bouton.setAttribute("aria-label", "Voir " + cat.titre);
  bouton.append(el("span", "card-icon", cat.icone), el("span", "card-title", cat.titre),
    el("span", "card-desc", cat.accroche));
  bouton.addEventListener("click", () => ouvrir(cat));
  conteneur.appendChild(bouton);
});

// ===== Coups de cœur =====
const toutesLesCartes = CATEGORIES.flatMap((c) => c.groupes.flatMap((g) => g.cartes || []));
const zoneCoeur = document.getElementById("coups-de-coeur");
COUPS_DE_COEUR.forEach((nom) => {
  const c = toutesLesCartes.find((x) => x.nom === nom);
  if (!c) return;
  const carte = el("article", "treat");
  if (c.prix) carte.appendChild(el("span", "price", c.prix));
  carte.append(el("h4", "", c.nom), el("p", "", c.desc || ""));
  zoneCoeur.appendChild(carte);
});

// ===== Avis =====
const listeAvis = document.getElementById("avis-liste");
AVIS.forEach((a) => {
  const fig = el("figure", "review");
  const etoiles = el("div", "stars", "★".repeat(a.note) + "☆".repeat(5 - a.note));
  etoiles.setAttribute("role", "img");
  etoiles.setAttribute("aria-label", a.note + " étoiles sur 5");
  const pied = el("footer");
  pied.append(el("span", "avatar", a.nom[0]), el("span", "", a.nom));
  fig.append(etoiles, el("p", "", "« " + a.texte + " »"), pied);
  listeAvis.appendChild(fig);
});

// Note générale en gros
const moyenne = NOTE_GLOBALE ? NOTE_GLOBALE.note : AVIS.reduce((t, a) => t + a.note, 0) / AVIS.length;
const total = NOTE_GLOBALE ? NOTE_GLOBALE.total : AVIS.length;
const noteTxt = moyenne.toFixed(1).replace(".", ",");
document.getElementById("note-globale").textContent = noteTxt;
const zoneEtoiles = document.getElementById("note-etoiles");
zoneEtoiles.setAttribute("aria-label", "Note de " + noteTxt + " sur 5");
zoneEtoiles.append("★★★★★", el("span", "", "★★★★★"));
zoneEtoiles.lastChild.style.width = (moyenne / 5) * 100 + "%";
document.getElementById("note-total").textContent = "sur + de 75 " + " avis";

// Flèches du carrousel d'avis
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
function majFleches() {
  prev.disabled = listeAvis.scrollLeft < 5;
  next.disabled = listeAvis.scrollLeft + listeAvis.clientWidth >= listeAvis.scrollWidth - 5;
}
prev.addEventListener("click", () => listeAvis.scrollBy({ left: -(listeAvis.clientWidth + 16), behavior: "smooth" }));
next.addEventListener("click", () => listeAvis.scrollBy({ left: listeAvis.clientWidth + 16, behavior: "smooth" }));
listeAvis.addEventListener("scroll", majFleches);
window.addEventListener("resize", majFleches);
majFleches();

// ===== Fenêtre de détail =====
function ouvrir(cat) {
  document.getElementById("detail-titre").textContent = cat.icone + " " + cat.titre;
  document.getElementById("detail-intro").textContent = cat.intro;
  const contenu = document.getElementById("detail-contenu");
  contenu.replaceChildren();

  cat.groupes.forEach((g) => {
    const bloc = el("section", "detail-group");
    bloc.appendChild(el("h4", "", g.titre));
    if (g.items) {
      const liste = el("ul", "chips");
      g.items.forEach((nom) => liste.appendChild(el("li", "", nom)));
      bloc.appendChild(liste);
    } else {
      const liste = el("ul", "mini-cards");
      g.cartes.forEach((c) => {
        const li = el("li", "mini-card");
        li.appendChild(el("span", "mini-name", c.nom));
        if (c.prix) li.appendChild(el("span", "mini-price", c.prix));
        if (c.desc) li.appendChild(el("span", "mini-desc", c.desc));
        liste.appendChild(li);
      });
      bloc.appendChild(liste);
    }
    contenu.appendChild(bloc);
  });

  dialog.showModal();
  dialog.scrollTop = 0;
}

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

// ===== Année, horaires, statut ouvert/fermé =====
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Horaires du lundi (0) au dimanche (6). Une fin > 24 veut dire "après minuit" (25 = 1h).
const HORAIRES = [null, [15, 22], [14, 21], [15, 21], [15, 25], [14, 26], [14, 19]];
const maintenant = new Date();
const jour = (maintenant.getDay() + 6) % 7;
const heure = maintenant.getHours() + maintenant.getMinutes() / 60;

const lignes = document.querySelectorAll(".hours div");
if (lignes.length === 7) lignes[jour].classList.add("today");

const veille = HORAIRES[(jour + 6) % 7];
const auj = HORAIRES[jour];
const ouvert = (auj && heure >= auj[0] && heure < auj[1]) || (veille && veille[1] > 24 && heure < veille[1] - 24);
const statut = document.getElementById("statut");
if (statut) {
  statut.hidden = false;
  statut.classList.toggle("open", !!ouvert);
  statut.textContent = ouvert ? "Ouvert maintenant" : "Fermé pour le moment, voir les horaires";
}

// ===== Animations =====
document.documentElement.classList.add("js");

// Bandeaux défilants : on double le contenu pour une boucle continue
document.querySelectorAll(".track").forEach((t) => { t.innerHTML += t.innerHTML; });

// Apparition des blocs quand on arrive dessus
const aReveler = document.querySelectorAll(".card, .treat, .score, .slider, .info-box, .sub");
aReveler.forEach((e) => {
  e.classList.add("reveal");
  e.style.setProperty("--i", [...e.parentNode.children].indexOf(e));
});
const obs = new IntersectionObserver((entrees) => {
  entrees.forEach((x) => {
    if (x.isIntersecting) { x.target.classList.add("in"); obs.unobserve(x.target); }
  });
}, { threshold: 0.15 });
aReveler.forEach((e) => obs.observe(e));