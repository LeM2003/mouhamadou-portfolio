// Balisage de la visite, repris tel quel de la maquette. Le moteur (moteur.js) le manipule directement.
export const BALISAGE = `<canvas id="ciel" aria-hidden="true"></canvas>
<header><h1>Mouhamadou Diouf<span>Développeur web et IA, Dakar</span></h1><a id="rapide" href="/">Version rapide</a><button id="plan" type="button" hidden>Plan</button><a href="/CV-Mouhamadou-Diouf.pdf">CV</a><a class="wa">WhatsApp</a><button id="son" type="button" aria-pressed="true">Son : oui</button></header>
<div id="toc" aria-hidden="true">Toc toc</div>
<button id="porte" type="button"><span class="lu">Frapper à la porte</span></button>
<section id="bulle" aria-live="polite"><p id="dit"></p><div id="actes"></div><div id="pas"></div></section>
<div id="voile"></div>
<main id="route"><h2 class="lu">Visite de Diouf Builds : mon nom, Liggeyo Campus, NDIMBEUL, mes vidéos, mon parcours, mon assistant, votre projet, contact</h2></main>
<div id="attente"><b>Diouf Builds</b><span id="etat">J’arrive…</span></div>
<dialog id="ecole" aria-label="Devenir élève, démonstration"><div class="haut"><span>Démonstration</span><button type="button" id="fermer">Fermer</button></div><div id="scene"></div></dialog>
<dialog id="lieux" aria-label="Plan de la visite"><div class="haut"><span>Où voulez-vous aller ?</span><button type="button" id="fermerPlan">Fermer</button></div><div id="liste"></div></dialog>`;
