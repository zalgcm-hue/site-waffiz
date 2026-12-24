// ===== Prix (modifiables ici) =====
const PRIX = { gaufre: "3,50 €", crepe: "3,50 €", croissant: "3,50 €", classique: "0,50 €", sweet: "0,80 €", premium: "1 €", coulis: "1 €" };

// ===== Données de la carte =====
function composer(base, prixBase) {
  return [
    { titre: "Étape 1 : la base", cartes: [{ nom: base, prix: prixBase }] },
    { titre: "Étape 2 : toppings classiques", prix: PRIX.classique + " / topping", items: [
      "Noix de coco râpée", "Copeaux de chocolat", "Copeaux de chocolat blanc", "Vermicelles multicolores"] },
    { titre: "Étape 2 : toppings sweet", prix: PRIX.sweet + " / topping", items: ["Granola", "Lotus", "M&M's", "Oreo"] },
    { titre: "Étape 2 : toppings premium", prix: PRIX.premium + " / topping", items: [
      "Banane", "Fraise", "Fraise Tagada", "Bam's", "Mars", "Ferrero Rocher", "Kinder Bueno", "Bueno White",
      "Bounty", "Daim", "Smarties", "M&M's peanuts", "Schokobon", "Kinder Maxi", "Maltesers", "Brownie"] },
    { titre: "Étape 3 : coulis", prix: PRIX.coulis + " / coulis", items: [
      "Chocolat", "Chocolat blanc", "Caramel salé", "Fruits rouges", "Noisette", "Pistache", "Nutella"] },
    { titre: "Étape 4 : extras", cartes: [
      { nom: "Chantilly", prix: "0,50 €" }, { nom: "Sundizz", prix: "1,50 €" }, { nom: "Boule de glace", prix: "2,50 €" }] }
  ];
}

const CATEGORIES = [
  { icone: "🧇", titre: "Gaufres", accroche: "Chaudes et croustillantes",
    intro: "Choisissez votre gaufre, puis ajoutez toppings, coulis et extras.", groupes: composer("Gaufre", PRIX.gaufre) },
  { icone: "🥞", titre: "Crêpes", accroche: "Fines et gourmandes",
    intro: "Choisissez votre crêpe, puis ajoutez toppings, coulis et extras.", groupes: composer("Crêpe", PRIX.crepe) },
  { icone: "🥐", titre: "Croissants", accroche: "Garnis à votre goût",
    intro: "Choisissez votre croissant, puis ajoutez toppings, coulis et extras.", groupes: composer("Croissant", PRIX.croissant) },
  { icone: "⭐", titre: "Signatures", accroche: "Nos recettes maison",
    intro: "À commander en gaufre, en croissant ou en crêpe.",
    groupes: [{ titre: "Les recettes", cartes: [
      { nom: "La Gourmande", prix: "8,50 €", desc: "Morceaux de Mars et de Daim, nappage Nutella et caramel beurre salé, chantilly" },
      { nom: "Fraizz", prix: "7,50 €", desc: "Rondelles de fraise, éclats de spéculoos, nappage chocolat blanc, chantilly" },
      { nom: "Nutella Coco", prix: "5,50 €", desc: "Nutella, copeaux de noix de coco, chantilly" },
      { nom: "Bueno Mix", prix: "6,50 €", desc: "Morceaux de Kinder Bueno, copeaux de chocolat, nappage noisette, chantilly" },
      { nom: "M&M's World", prix: "7,50 €", desc: "Pâte à gaufre fourrée de M&M's, éclats de M&M's crispy et peanuts, nappage chocolat, chantilly" }
    ] }] },
  { icone: "🍨", titre: "Waff' Ice", accroche: "Coupes glacées et boules",
    intro: "Nos coupes glacées, sundaes et boules de glace.",
    groupes: [
      { titre: "Les coupes", cartes: [
        { nom: "Blanche Neige", prix: "7,50 €", desc: "Glace vanille, chocolat blanc, chantilly, copeaux de chocolat, coulis chocolat" },
        { nom: "Crazy Peanuts", prix: "8 €", desc: "Glace chocolat cacahuète, vanille, copeaux de chocolat, Ferrero Rocher, nappage chocolat, chantilly" },
        { nom: "Chérie Coco", prix: "8 €", desc: "Glace coco choco, chocolat blanc crunchy, noix de coco, Bounty, nappage chocolat blanc, chantilly" },
        { nom: "Candy Love", prix: "8 €", desc: "Glace licorne, bubble gum et barbe à papa, fraises Tagada, Bam’s, vermicelles multicolores, coulis de fruits rouges, chantilly" },
        { nom: "Oréo", prix: "7,50 €", desc: "Glaces Oréo, vanille, chocolat, éclats d’Oréo craquant, copeaux de chocolat" },
        { nom: "Mars Attack", prix: "7,50 €", desc: "Glace vanille et caramel salé, Mars, copeaux de chocolat, nappage caramel salé, chantilly" },
        { nom: "Banana Split", prix: "7,50 €", desc: "Banane entière, glace vanille, chocolat, fraise, chantilly, brisure d’Oreo, coulis chocolat, fraise fruit" }, // prix à vérifier
        { nom: "Tropique", prix: "7,50 €", desc: "Glace passion, mangue, melon, chantilly, coulis de fruits rouges, fraise fruit" }, // prix à vérifier
        { nom: "Fraise Melba", prix: "7,50 €", desc: "Fraise fruit, glace vanille et fraise, chantilly, copeaux de chocolat blanc" } // prix à vérifier
      ] },
      { titre: "Sundae", cartes: [
        { nom: "Sundae", prix: "4 €", desc: "Nappage au choix (caramel, fruits rouges, chocolat, Nutella) et topping au choix (Lotus, Granola, M&M's, Oreo)" }
      ] },
      { titre: "Parfums des boules", items: [
        "Vanille", "Barbe à papa", "Bubble gum", "Licorne", "Melon", "Vanille cookie", "Fraise", "Chocolat", "Mars",
        "Peanut chocolat", "Choco 3 T blanc", "Crunchy", "Passion", "Caramel beurre salé", "Framboise"] },
      { titre: "Boules de glace", cartes: [
        { nom: "1 boule", prix: "2,50 €" },
        { nom: "2 boules", prix: "4 €" },
        { nom: "3 boules", prix: "5 €" },
        { nom: "Supplément chantilly", prix: "0,50 €" }
      ] }
    ] },
  { icone: "🥤", titre: "Boissons", accroche: "Smoothies, chaud et softs",
    intro: "Milkshakes de 6,50 € à 7 € selon la recette.",
    groupes: [
      { titre: "Milkshakes", cartes: [
        { nom: "Vanille", prix: "6,50 €" },
        { nom: "Brownie", prix: "7 €" },
        { nom: "Mix Kinder", prix: "7 €" },
        { nom: "Granola", prix: "7 €" },
        { nom: "Fraise Banane", prix: "6,50 €" },
        { nom: "Nutella", prix: "7 €" },
        { nom: "Bueno", prix: "6,50 €" },
        { nom: "Caramel", prix: "6,50 €" },
        { nom: "Oreo", prix: "7 €" }
      ] },
      { titre: "Smoothies", cartes: [{ nom: "Smoothie", prix: "4 €", desc: "Au choix parmi toutes les recettes ci-dessous" }] },
      { titre: "Les recettes de smoothies", cartes: [
        { nom: "Strawberry Split", desc: "Fraise, banane, papaye, cerise" },
        { nom: "Berry Passion", desc: "Framboise, myrtille, banane" },
        { nom: "Mango Paradise", desc: "Mangue, fruit de la passion, ananas, citron" },
        { nom: "Tropi-Colada", desc: "Banane, noix de coco, ananas" },
        { nom: "Caribbean Kiss", desc: "Melon, fraise, mangue, citron" }
      ] },
      { titre: "Boissons chaudes", cartes: [
        { nom: "Expresso", prix: "1,50 €" },
        { nom: "Double expresso", prix: "2 €" },
        { nom: "Thé", prix: "1,50 €" },
        { nom: "Chocolat chaud", prix: "2 €" }
      ] },
      { titre: "Softs et sirops", cartes: [
        { nom: "Softs", prix: "2 €", desc: "Palestine Cola 33 cl, Oasis Tropical, Oasis Fraise Framboise, Oasis Pomme Cassis, Schweppes Agrumes, Schweppes Pomme, Ice Tea, Ice Tea Framboise, Ifruit" },
        { nom: "Red Bull", prix: "3 €" },
        { nom: "Cristaline", prix: "1,50 €" },
        { nom: "Sirops", prix: "2 €", desc: "Fraise, cerise, grenadine, framboise, pêche, menthe, citron, fruit de la passion kiwi" }
      ] }
    ] }
];

// Coups de cœur : le nom doit être identique à celui de la carte ci-dessus.
// emojis = 1 grand + 2 petits, couleur = fond du panneau
const COUPS_DE_COEUR = [
  { nom: "Fraizz",        emojis: ["🍓", "🍪", "🍦"], couleur: "var(--pink-light)" },
  { nom: "Candy Love",    emojis: ["🦄", "🍬", "🍓"], couleur: "#d9ccff" },
  { nom: "Crazy Peanuts", emojis: ["🥜", "🍫", "🍨"], couleur: "#ffe08a" },
  { nom: "Blanche Neige", emojis: ["🍦", "🤍", "🍫"], couleur: "#c4f1e2" }
];

// ⚠️ Avis d'exemple : remplacez-les par de vrais avis clients, ou videz la liste pour masquer la section.
const AVIS = [
  { nom: "Sofia Tay", note: 5, texte: "Très bon accueil, serveuse gentille et souriante. Je recommande !" },
  { nom: "Aysha", note: 5, texte: "Très belle découverte chez Waffiz ! Le salon est joliment décoré, propre et chaleureux — une ambiance parfaite pour une pause gourmande entre amies ou en famille. J’ai pris une crêpe Nutella & pistache et une café viennois, c’était tout simplement délicieux🤤💚" },
  { nom: "Hassan Amar", note: 5, texte: "Rapport qualité prix imbattable sur le marché serveur incroyable nourriture délicieuse vous pouvez y aller les yeux fermés . Au top 🙏❤️ …" },
  { nom: "zinouthebest", note: 5, texte: "Je vous conseil de vous arretez dans cette endroit. Tout est parfait !" },
  { nom: "Assia Sirine", note: 5, texte: "Je suis passé hier soir avec mes 3copines, je conseille fortement les waffles sont excellentes. Je souligne la gentillesse et la bienveillance de la dame qui nous a servi. Elle était adorable et au top. Merci beaucoup " },
  { nom: "Mendoza Okl", note: 4, texte: "Très accueillant à l’écoute j’ai trop aimé ouvert tardivement c’est la frappe ! 😋 …" }
];

// null = calculée avec les avis ci-dessus, ou { note: 4.8, total: 126 } pour vos vrais chiffres Google
const NOTE_GLOBALE = { note: 4.8, total: 72 };

// Horaires du lundi au dimanche. Fin > 24 = après minuit (25 = 1h).
const HORAIRES = [null, [15, 22], [14, 21], [15, 21], [15, 25], [14, 26], [14, 19]];
const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];


// ===== Outils =====
function el(tag, classe, texte) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

const dialog = document.getElementById("detail");


// ===== Fenêtre de détail =====
function ouvrir(cat) {
  document.getElementById("detail-titre").textContent = cat.icone + " " + cat.titre;
  document.getElementById("detail-intro").textContent = cat.intro;
  const contenu = document.getElementById("detail-contenu");
  contenu.replaceChildren();

  cat.groupes.forEach((g) => {
    let liste;
    if (g.items) {
      liste = el("ul", "chips");
      g.items.forEach((nom) => liste.appendChild(el("li", "", nom)));
    } else {
      liste = el("ul", "mini-cards");
      g.cartes.forEach((c) => {
        const li = el("li", "mini-card");
        li.appendChild(el("span", "mini-name", c.nom));
        if (c.prix) li.appendChild(el("span", "mini-price", c.prix));
        if (c.desc) li.appendChild(el("span", "mini-desc", c.desc));
        liste.appendChild(li);
      });
    }
    const n = g.items ? g.items.length : g.cartes.length;

    if (n > 3) {
      const det = el("details", "acc");
      det.name = "groupe";
      const bouton = el("summary", "acc-btn");
      bouton.appendChild(el("span", "acc-title", g.titre));
      if (g.prix) bouton.appendChild(el("span", "group-price", g.prix));
      bouton.appendChild(el("span", "acc-count", n + " choix"));
      const panneau = el("div", "panel");
      panneau.appendChild(liste);
      det.append(bouton, panneau);
      contenu.appendChild(det);
    } else {
      const bloc = el("section", "detail-group");
      const titre = el("h4", "", g.titre);
      if (g.prix) titre.appendChild(el("span", "group-price", g.prix));
      bloc.append(titre, liste);
      contenu.appendChild(bloc);
    }
  });

  dialog.showModal();
  dialog.scrollTop = 0;
}

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  const dedans = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!dedans) dialog.close();
});


// ===== Produits : emoji + texte =====
const conteneur = document.getElementById("cartes");

CATEGORIES.forEach((cat) => {
  const bouton = el("button", "card");
  bouton.type = "button";
  bouton.setAttribute("aria-label", "Voir " + cat.titre);
  bouton.setAttribute("aria-haspopup", "dialog");

  const emoji = el("span", "card-emoji", cat.icone);
  emoji.setAttribute("aria-hidden", "true");

  bouton.append(emoji, el("span", "card-title", cat.titre), el("span", "card-desc", cat.accroche));
  bouton.addEventListener("click", () => ouvrir(cat));
  conteneur.appendChild(bouton);
});


// ===== Coups de cœur (cartes d'information) =====
const zoneCoeur = document.getElementById("coups-de-coeur");

COUPS_DE_COEUR.forEach((cp) => {
  const cat = CATEGORIES.find((c) => c.groupes.some((g) => (g.cartes || []).some((x) => x.nom === cp.nom)));
  if (!cat) return;
  const recette = cat.groupes.flatMap((g) => g.cartes || []).find((x) => x.nom === cp.nom);

  const carte = el("article", "treat");
  carte.style.setProperty("--tint", cp.couleur);

  const visuel = el("div", "treat-visual");
  visuel.setAttribute("aria-hidden", "true");
  visuel.append(el("span", "t-main", cp.emojis[0]), el("span", "t-a", cp.emojis[1]), el("span", "t-b", cp.emojis[2]));

  const puces = el("ul", "treat-chips");
  (recette.desc || "").split(", ").filter(Boolean).forEach((p) => {
    puces.appendChild(el("li", "", p.charAt(0).toUpperCase() + p.slice(1)));
  });

  const corps = el("div", "treat-body");
  corps.append(
    el("span", "treat-tag", cat.icone + " " + cat.titre),
    el("h4", "treat-name", recette.nom),
    puces,
    el("span", "treat-price", recette.prix || "")
  );

  carte.append(visuel, corps);
  zoneCoeur.appendChild(carte);
});


// ===== Avis =====
const sectionAvis = document.getElementById("avis");

if (!AVIS.length && !NOTE_GLOBALE) {
  sectionAvis.hidden = true;
  document.querySelector('a[href="#avis"]')?.remove();
} else {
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

  const moyenne = NOTE_GLOBALE ? NOTE_GLOBALE.note : AVIS.reduce((t, a) => t + a.note, 0) / AVIS.length;
  const total = NOTE_GLOBALE ? NOTE_GLOBALE.total : AVIS.length;
  const noteTxt = moyenne.toFixed(1).replace(".", ",");
  document.getElementById("note-globale").textContent = noteTxt;
  const zoneEtoiles = document.getElementById("note-etoiles");
  zoneEtoiles.setAttribute("aria-label", "Note de " + noteTxt + " sur 5");
  zoneEtoiles.append("★★★★★", el("span", "", "★★★★★"));
  zoneEtoiles.lastChild.style.width = (moyenne / 5) * 100 + "%";
  document.getElementById("note-total").textContent = "Plus de " + total + " avis";

  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");
  const majFleches = () => {
    prev.disabled = listeAvis.scrollLeft < 5;
    next.disabled = listeAvis.scrollLeft + listeAvis.clientWidth >= listeAvis.scrollWidth - 5;
  };
  prev.addEventListener("click", () => listeAvis.scrollBy({ left: -(listeAvis.clientWidth + 16), behavior: "smooth" }));
  next.addEventListener("click", () => listeAvis.scrollBy({ left: listeAvis.clientWidth + 16, behavior: "smooth" }));
  listeAvis.addEventListener("scroll", majFleches);
  window.addEventListener("resize", majFleches);
  majFleches();
}


// ===== Année, horaires, statut ouvert/fermé (heure de Paris) =====
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const fmtH = (h) => (h % 24) + "h";

function maintenantParis() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Paris", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
  }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const jour = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday);
  return { jour, heure: +p.hour + +p.minute / 60 };
}

function calculerStatut() {
  const { jour, heure } = maintenantParis();
  const auj = HORAIRES[jour];
  const veille = HORAIRES[(jour + 6) % 7];

  if (veille && veille[1] > 24 && heure < veille[1] - 24) return { ouvert: true, texte: "Ouvert jusqu'à " + fmtH(veille[1]) };
  if (auj && heure >= auj[0] && heure < Math.min(auj[1], 24)) return { ouvert: true, texte: "Ouvert jusqu'à " + fmtH(auj[1]) };

  for (let d = 0; d < 7; d++) {
    const h = HORAIRES[(jour + d) % 7];
    if (h && (d > 0 || heure < h[0])) {
      const quand = d === 0 ? "aujourd'hui" : d === 1 ? "demain" : JOURS[(jour + d) % 7];
      return { ouvert: false, texte: "Fermé, ouvre " + quand + " à " + fmtH(h[0]) };
    }
  }
  return { ouvert: false, texte: "Fermé pour le moment" };
}

const lignes = document.querySelectorAll(".hours div");
if (lignes.length === 7) lignes[maintenantParis().jour].classList.add("today");

const statut = document.getElementById("statut");
function majStatut() {
  const s = calculerStatut();
  statut.hidden = false;
  statut.classList.toggle("open", s.ouvert);
  statut.textContent = s.texte;
}
if (statut) { majStatut(); setInterval(majStatut, 60000); }


// ===== Animations =====
document.documentElement.classList.add("js");

document.querySelectorAll(".track").forEach((t) => {
  [...t.children].forEach((n) => t.appendChild(n.cloneNode(true)));
});

const aReveler = document.querySelectorAll(".card, .treat, .score, .slider, .info-box, .sub");
if ("IntersectionObserver" in window) {
  aReveler.forEach((e) => {
    e.classList.add("reveal");
    e.style.setProperty("--i", Math.min([...e.parentNode.children].indexOf(e), 5));
  });
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("in"); obs.unobserve(x.target); }
    });
  }, { threshold: 0.15 });
  aReveler.forEach((e) => obs.observe(e));
}


// ===== En-tête qui se réduit au défilement =====
const header = document.querySelector(".site-header");
const majHeader = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", majHeader, { passive: true });
majHeader();


// ===== Menu mobile =====
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

function fermerMenu() {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Ouvrir le menu");
}
menuBtn.addEventListener("click", () => {
  const ouvert = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(ouvert));
  menuBtn.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
});
nav.querySelectorAll("a").forEach((l) => l.addEventListener("click", fermerMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermerMenu(); });
document.addEventListener("click", (e) => { if (!e.target.closest(".site-header")) fermerMenu(); });