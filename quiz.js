'use strict';
const situations = [
  {q:'Un matricule sans nom peut-il être une donnée personnelle ?', a:['Oui, si un service peut le relier à une personne.','Non, seuls les noms sont concernés.','Seulement si le matricule est public.'], key:0, why:'Un identifiant indirect suffit si un recoupement permet de retrouver la personne.'},
  {q:'Pour envoyer un lien de webinaire, quel choix correspond à la finalité ?', a:['Exiger une pièce d’identité.','Recueillir une adresse de contact et expliquer son usage.','Copier les adresses depuis un groupe privé.'], key:1, why:'L’adresse sert à transmettre le lien. La personne doit pouvoir comprendre la collecte et exercer ses droits.'},
  {q:'Une équipe veut tester un pointage par empreinte digitale. Que doit-elle prévoir ?', a:['Lancer le test dès que cinq salariés acceptent.','Afficher une note après la mise en service.','Justifier le besoin, examiner les alternatives et obtenir l’autorisation préalable applicable.'], key:2, why:'Le recours à la biométrie fait intervenir une autorisation préalable de l’ARTCI. Une phase pilote implique déjà un traitement si de vraies empreintes sont utilisées.'},
  {q:'Une cliente demande une copie des données qui la concernent. Quelle suite donner ?', a:['Exporter tout le fichier pour aller plus vite.','Vérifier son identité de manière adaptée, isoler ses données et protéger les tiers.','Lui demander son mot de passe.'], key:1, why:'L’accès porte sur ses données. Utilisez un canal fiable et protégez les informations des autres personnes.'},
  {q:'Comment remettre une liste de présence au prestataire ?', a:['Partager une copie limitée, accessible aux personnes désignées pour la durée utile.','Masquer les colonnes sensibles dans la copie complète.','Publier le fichier derrière une adresse difficile à deviner.'], key:0, why:'Une copie limitée, des droits nominatifs et une fin d’accès réduisent effectivement l’exposition.'},
  {q:'Vous découvrez un lien public vers un fichier client. Quel geste faire en premier ?', a:['Attendre le prochain contrôle mensuel.','Supprimer les journaux pour limiter les traces.','Restreindre le lien, alerter le référent et conserver les éléments utiles.'], key:2, why:'La priorité est de contenir l’exposition et d’établir les faits pour permettre au responsable d’évaluer la suite.'}
];
const form = document.getElementById('quiz');
const container = document.getElementById('questions');
const result = document.getElementById('result');
const retry = document.getElementById('retry');
const grade = document.getElementById('grade');
situations.forEach((s, i) => {
  const block = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = (i + 1) + '. ' + s.q;
  block.append(legend);
  s.a.forEach((choice, j) => {
    const label = document.createElement('label');
    label.className = 'option';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'question-' + i;
    radio.value = String(j);
    radio.required = true;
    label.append(radio, document.createTextNode(choice));
    block.append(label);
  });
  const feedback = document.createElement('p');
  feedback.className = 'feedback';
  feedback.hidden = true;
  block.append(feedback);
  container.append(block);
});
grade.hidden = false;
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  let score = 0;
  const responses = new FormData(form);
  Array.from(container.children).forEach((block, i) => {
    const s = situations[i];
    const correct = responses.get('question-' + i) === String(s.key);
    if (correct) score++;
    const feedback = block.querySelector('.feedback');
    feedback.textContent = (correct ? 'Bonne réponse. ' : 'Réponse attendue : ' + s.a[s.key] + ' ') + s.why;
    feedback.classList.toggle('again', !correct);
    feedback.hidden = false;
    block.querySelectorAll('input').forEach(input => {input.disabled = true;});
  });
  result.textContent = 'Résultat : ' + score + ' / ' + situations.length + '. ' + (score === situations.length ? 'Vous avez identifié tous les bons gestes.' : 'Relisez les explications sous chaque situation, puis réessayez.');
  retry.hidden = false;
  grade.hidden = true;
  result.focus();
});
retry.addEventListener('click', () => {
  container.querySelectorAll('input').forEach(input => {input.disabled = false;});
  form.reset();
  container.querySelectorAll('.feedback').forEach(p => {p.hidden = true;});
  result.textContent = '';
  retry.hidden = true;
  grade.hidden = false;
  container.querySelector('input').focus();
});
