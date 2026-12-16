const remplie = document.getElementById("xpRemplie"); // la partie colorée de la barre XP
const texteXp = document.getElementById("xpTexte"); // le texte « XP … »
const badge = document.getElementById("badge"); // le badge de la section contact
const texteBadge = document.getElementById("badgeTexte"); // le texte du badge
const manette = document.getElementById("manette"); // la manette cliquable
const zoneManette = document.querySelector(".manette-zone"); // la zone autour de la manette
const bonus = document.getElementById("bonus"); // le message +100 XP
const couleurs = ["#ff7a6b", "#ffd166", "#7be0ad", "#23304a", "#ffffff"]; // couleurs des confettis
let xpBonus = 0; // les points gagnés en cliquant sur la manette
let minuterie; // sert à effacer le message +100 XP

texteBadge.textContent = "🏆 Niveau débloqué : tu as lu tout mon portfolio !"; // on écrit le message du badge
document.body.classList.add("pret"); // dit au CSS que le JavaScript fonctionne

function majXp() { // fonction qui met à jour la barre XP
  const hauteurTotale = document.documentElement.scrollHeight - window.innerHeight; // distance totale qu'on peut défiler
  const pourcent = hauteurTotale > 0 ? (window.scrollY / hauteurTotale) * 100 : 0; // avancement en pourcentage
  const limite = Math.min(100, Math.max(0, pourcent)); // on garde un nombre entre 0 et 100
  remplie.style.width = limite + "%"; // on agrandit la barre
  texteXp.textContent = "XP " + (Math.round(limite * 10) + xpBonus); // XP du défilement (max 1000) + bonus
} // fin de la fonction

window.addEventListener("scroll", majXp); // on met à jour à chaque défilement
window.addEventListener("resize", majXp); // et quand la taille de l'écran change
majXp(); // premier calcul au chargement de la page

function confettis() { // fonction qui lance des confettis
  for (let i = 0; i < 14; i++) { // on en crée 14
    const c = document.createElement("span"); // un nouveau petit rond
    c.className = "confetti"; // on lui donne son style
    c.setAttribute("aria-hidden", "true"); // il est décoratif
    const angle = (Math.PI * 2 * i) / 14; // chaque confetti part dans une direction différente
    const distance = 70 + Math.random() * 60; // à une distance un peu au hasard
    c.style.setProperty("--dx", Math.cos(angle) * distance + "px"); // déplacement à l'horizontale
    c.style.setProperty("--dy", Math.sin(angle) * distance + "px"); // déplacement à la verticale
    c.style.background = couleurs[i % couleurs.length]; // une couleur à tour de rôle
    zoneManette.appendChild(c); // on l'ajoute à la page
    setTimeout(function () { c.remove(); }, 1000); // on l'enlève après une seconde
  } // fin de la boucle
} // fin de la fonction

manette.addEventListener("click", function () { // quand on clique sur la manette
  xpBonus += 100; // on gagne 100 points
  bonus.textContent = "+100 XP !"; // on affiche le message
  bonus.classList.remove("pop"); // on enlève l'animation pour pouvoir la relancer
  void bonus.offsetWidth; // astuce : force le navigateur à redémarrer l'animation
  bonus.classList.add("pop"); // on lance l'animation
  confettis(); // on lance les confettis
  clearTimeout(minuterie); // on annule l'ancien effacement du message
  minuterie = setTimeout(function () { bonus.textContent = ""; }, 1000); // on efface le message après une seconde
  majXp(); // on met à jour le compteur
}); // fin du clic

const aRevele = document.querySelectorAll(".carte, .niveaux li"); // les éléments qui apparaissent en défilant
aRevele.forEach(function (el, i) { // pour chaque élément
  el.classList.add("a-reveler"); // il commence caché
  el.style.setProperty("--retard", (i % 3) * 0.12 + "s"); // petit retard pour arriver l'un après l'autre
}); // fin de la boucle

const obsReveler = new IntersectionObserver(function (entrees) { // surveille quand ils arrivent à l'écran
  entrees.forEach(function (entree) { // pour chaque élément surveillé
    if (!entree.isIntersecting) return; // pas encore visible : on attend
    entree.target.classList.add("revele"); // on le fait apparaître
    obsReveler.unobserve(entree.target); // on arrête de le surveiller
  }); // fin de la boucle
}, { threshold: 0.15 }); // dès qu'on en voit 15 %
aRevele.forEach(function (el) { obsReveler.observe(el); }); // on surveille chaque élément

const obsSections = new IntersectionObserver(function (entrees) { // surveille les grandes sections
  entrees.forEach(function (entree) { // pour chaque section
    if (!entree.isIntersecting) return; // si elle n'est pas visible, on ne fait rien
    if (entree.target.id === "contact") badge.classList.add("visible"); // contact visible : on montre le badge
    if (entree.target.id === "competences") entree.target.classList.add("remplies"); // compétences visibles : les barres se remplissent
  }); // fin de la boucle
}, { threshold: 0.4 }); // il faut voir 40 % de la section
obsSections.observe(document.getElementById("contact")); // on surveille le contact
obsSections.observe(document.getElementById("competences")); // on surveille les compétences

const liens = document.querySelectorAll("nav a"); // tous les liens du menu
const obsMenu = new IntersectionObserver(function (entrees) { // surveille la section au milieu de l'écran
  entrees.forEach(function (entree) { // pour chaque section
    if (!entree.isIntersecting) return; // on ne garde que celle qui est visible
    liens.forEach(function (l) { // on parcourt les liens
      l.classList.toggle("actif", l.getAttribute("href") === "#" + entree.target.id); // le bon lien est surligné
    }); // fin de la boucle des liens
  }); // fin de la boucle des sections
}, { rootMargin: "-45% 0px -50% 0px" }); // on regarde une ligne au milieu de l'écran
document.querySelectorAll("main section").forEach(function (s) { obsMenu.observe(s); }); // on surveille chaque section
