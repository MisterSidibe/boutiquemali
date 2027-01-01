// BoutiqueMali — choix de la langue des pages en ligne (🌐 en haut à droite).
// La page est écrite en français ; ce petit moteur remplace les phrases françaises par celles de la langue choisie
// (fichier lang-xx.js, chargé seulement si on choisit cette langue). Rien n'est envoyé ailleurs.
(function () {
  "use strict";
  var CLES = ["Chargement…","Commandez depuis votre téléphone, livraison chez vous","Mon compte","Je m'inscris","J'ai déjà un compte","Une seule fois. Vos informations servent seulement à la livraison.","Nom","Prénom","Téléphone","Quartier ou ville","Adresse (rue, porte, repère)","Choisissez un code secret (8 à 14 caractères : majuscule, minuscule, chiffre et caractère spécial)","Exemple de forme :","(ne prenez pas celui-ci !). Pas votre numéro de téléphone. Ce code sert à retrouver votre compte sur un autre téléphone : ne le donnez à personne.","Créer mon compte","Code secret","Me connecter","J'ai oublié mon code secret","Un code vous est envoyé par SMS.","Code reçu par SMS","Nouveau code secret (majuscule, minuscule, chiffre et caractère spécial)","Changer mon code secret","Vérifiez votre numéro","Nous avons envoyé un code par SMS au","Code reçu","Vérifier","Renvoyer le code","Plus tard","🛒 Produits","✍️ Ma liste","📷 Ordonnance","🔍 Chercher : 3 lettres suffisent (sav, riz, sucr…)","Chercher un produit","Écrivez ce que vous voulez, comme vous le diriez au vendeur. La machine trouve les produits et les prix.","ex. 2 riz 25 kg, 3 huile, sucre, 1 savon omo","Trouver les prix","Prenez en photo votre ordonnance","signée par le médecin","(bien à plat : nom du médecin, signature, cachet et date lisibles). Le pharmacien la vérifie et vous envoie le prix. Sans signature du médecin, les médicaments sur ordonnance ne peuvent pas partir.","Photo de l'ordonnance","Un mot pour le pharmacien (facultatif)","ex. je préfère le générique","Continuer","Votre commande","🚚 Me faire livrer","🏪 Je viens chercher","Dans quelle boutique venez-vous ?","Livraison à","Repère pour le livreur","ex. derrière la mosquée, maison bleue","Téléphone à appeler à la livraison","Si le livreur ne trouve pas la maison, il appelle ce numéro (le vôtre ou celui de la personne qui reçoit).","Jour et heure de livraison","Entre 7h et 23h. Au plus tôt 1 heure après votre commande.","Livraison","Paiement (avant la livraison)","Mode de paiement","Valider la commande","← Modifier","Commande",". Pour la confirmer, envoyez :","par","au numéro marchand","Vous avez 2 heures pour payer. Après le paiement, vous recevez un SMS avec un « ID » (référence de la transaction).","Référence (ID) de la transaction","Numéro qui a payé","Nom de la personne qui a payé","(si ce n'est pas vous : un parent, un ami…)","ex. Fanta Diarra (ma sœur)","Payé avec","un autre numéro","que celui de votre compte ? Pas de problème : écrivez ce numéro et le nom de la personne. La boutique saura que ce paiement est pour","votre","commande grâce à la référence (ID).","J'ai payé","Voir ma commande","La boutique a préparé vos prix","J'accepte et je paie","Non merci, annuler","Vous avez reçu votre colis ?","Vérifiez la commande, puis signez avec le doigt dans le cadre.","Cadre de signature","Effacer","Nom de la personne qui reçoit","Je confirme la réception","Pourquoi ? (facultatif)","Annuler ma commande","Actualiser","Retour à la boutique","Gardez ce lien pour suivre votre commande.","Vérifier mon numéro","Adresse","Enregistrer l'adresse","Code actuel","Nouveau code","Changer mon code","Mes commandes","Me déconnecter de ce téléphone","Commander","Crédit (client fidèle)","Commande reçue — la boutique prépare les prix","Prix envoyés — à vous d'accepter","En attente du paiement","Paiement envoyé — la boutique vérifie","Paiement confirmé","En préparation","En route vers vous","Retour : marchandise à rapporter","Le serveur ne répond pas. Vérifiez votre connexion internet.","Cette boutique n'existe pas (vérifiez le lien).","Numéro de téléphone incorrect.","Écrivez votre nom.","Écrivez votre prénom.","Écrivez votre adresse.","Code secret trop faible : 8 à 14 caractères avec au moins 1 majuscule, 1 minuscule, 1 chiffre et 1 caractère spécial (! ? @ # …), sans espace et sans votre numéro de téléphone.","Code actuel incorrect.","Le nouveau code doit être différent de l'ancien.","Écrivez le numéro à appeler à la livraison (8 chiffres).","Ce numéro a déjà un compte : touchez « J'ai déjà un compte ».","Pas de compte avec ce numéro. Inscrivez-vous.","Trop d'essais. Réessayez dans 1 heure, ou « J'ai oublié mon code secret ».","Code incorrect ou expiré.","La boutique ne peut pas envoyer de SMS pour le moment. Appelez la boutique.","Trop de codes demandés. Attendez une heure.","Ce mode de paiement n'est pas disponible.","Choisissez où livrer.","Ce créneau n'est plus disponible (il faut commander au moins 1 heure avant).","Ce créneau vient d'être rempli, choisissez-en un autre.","Votre commande est vide.","Quantité incorrecte.","Un produit n'est plus en vente.","Il n'en reste plus assez.","Vous avez déjà 3 commandes en attente. Terminez-les d'abord.","La boutique reçoit beaucoup de commandes, réessayez plus tard.","Écrivez la référence (ID) reçue par SMS.","Écrivez le numéro qui a payé (8 chiffres).","Ce médicament demande une ordonnance signée par un médecin : ajoutez sa photo.","La photo n'a pas pu être envoyée. Reprenez-la.","Signez dans le cadre.","Cette commande ne peut plus être changée.","Commande introuvable.","Votre crédit ne suffit pas : encore "," possible. Retirez des articles ou payez par mobile money.","Le paiement à crédit est réservé aux clients fidèles choisis par la boutique.","Vous avez annulé un paiement : vous devez "," à la boutique. Payez votre dette pour commander à nouveau.","Il ne reste que ","Code secret incorrect (encore "," essai(s)).","Erreur : ","— choisir —","Bamako (livraison à l'heure choisie)","Régions (livraison en quelques jours)"," jour","Choisissez votre quartier ou votre ville.","Écrivez d'abord votre numéro de téléphone.","Nouveau code envoyé.","Bonjour ","envoyez votre ordonnance, on vous livre","commandez, on vous livre","  ✔ numéro vérifié","  (numéro pas encore vérifié)"," — ⛔ vous devez "," à la boutique (paiement annulé).","Pas encore de commande.","Expirée (pas payée)"," produit(s) pour « ","Aucun produit trouvé pour « "," ». Essayez avec 3 lettres (ex. « sav » pour savon), ou « Écrire ma liste ».","Aucun produit disponible pour le moment.","Enlever un ","Ajouter un ","sur ordonnance"," article"," + votre liste"," + ordonnance"," + à chiffrer","Écrivez d'abord votre liste.","Ce que la machine a trouvé"," (ordonnance)","Ce n'est pas ça : la boutique me dira le prix","Pas trouvé : la boutique me dira le prix","Rien trouvé. La boutique lira votre liste et vous enverra les prix.","Ajouter à ma commande","Photo illisible.","Ce fichier n'est pas une photo.","📍 Voir la position de la boutique","🧭 Suivre la position jusqu'à la boutique","Itinéraire Google Maps (avec internet)","Ouvrir dans une autre appli de carte","Sans internet : ouvrez cette page AVANT de partir et laissez-la ouverte. La flèche 🧭 utilise seulement le GPS du téléphone.","📍 Voir sur la carte (itinéraire)","À retirer à ",". Pas de transport.","Recherche de votre position (GPS)… Mettez-vous dehors si c'est long.","Activer la boussole (la flèche tourne avec le téléphone)","Suivre la position jusqu'à la boutique","le nord","le nord-est","le sud-est","le sud","le sud-ouest","le nord-ouest","Vous êtes arrivé !","La boutique est ici, à moins de 30 m.","La boutique est vers "," Marchez dans le sens de la flèche."," (Sans boussole : la flèche montre la direction quand le haut du téléphone est tourné vers le nord. En marchant, elle se règle toute seule.)","Boussole activée ✓","Boussole refusée.","Pas de boussole sur ce téléphone.","Ce téléphone ne donne pas sa position. Utilisez « Voir la position de la boutique ».","Autorisez la localisation (position) pour cette page dans les réglages du navigateur, puis réessayez.","Position GPS pas encore trouvée… restez dehors, ça peut prendre une minute.","— choisir la boutique —","Votre téléphone (si la boutique doit vous joindre)","Jour et heure où vous venez","Paiement (avant de venir)","Votre liste / message : « ","prix à venir","aucun (vous venez chercher)","choisissez où livrer","Total connu (le reste à venir)","Total à payer","Transport gratuit dans Bamako à partir de "," d'achats (encore ","Un médicament demande une ordonnance signée par un médecin : ajoutez sa photo (onglet « Ordonnance »).","La boutique va ","vérifier l'ordonnance et ","vous envoyer le prix total. Vous paierez seulement après avoir accepté."," : livraison en ",", prévue vers le ","Aucun créneau libre pour le moment. Réessayez plus tard ou appelez la boutique."," place","Crédit (client fidèle) — encore "," possible","Choisissez la boutique où vous venez.","Choisissez le jour et l'heure où vous venez.","Choisissez le jour et l'heure de livraison.","La boutique n'a pas encore de numéro de paiement.","Écrivez la référence (ID) reçue par SMS après le paiement.","Livraison à ","Livraison : "," · la boutique vous joindra au "," · le livreur appellera le ","Acceptée à crédit (client fidèle)","Retirée — signée ✔","Livrée — reçue et signée ✔","Prête — venez la chercher","Commande annulée"," La boutique vous a rendu votre argent."," Annulation acceptée : la boutique va vous rendre "," (moins les frais de transfert de l'opérateur)."," Contactez la boutique : ","Demande d'annulation envoyée : la boutique vous répond.","Commande expirée (pas payée dans les 2 heures).","Note de la boutique : "," La boutique vous rendra "," sur le numéro qui a payé (moins les frais de transfert de l'opérateur).","Rendre ma commande","Demander à rendre ma commande","Demander l'annulation","Vous pouvez rendre votre commande encore ","votre dette est annulée.","on vous rend votre argent.","Plus de 24 heures après la livraison : c'est une demande, la boutique l'accepte ou la refuse.","Vous pouvez annuler vous-même encore "," heure(s).","Plus de 24 heures après la commande : c'est une demande, la boutique l'accepte ou la refuse.","Retour accepté : rapportez la marchandise avant le "," à la boutique"," Votre dette sera alors annulée."," On vous rendra alors "," (moins les frais de transfert).","Payer maintenant","Annuler cette commande ?","Signez avec le doigt dans le cadre.","Écrivez le nom de la personne qui reçoit.","Commander — ","Pharmacie de l'hôpital"," · commandez, envoyez votre ordonnance","Nos autres boutiques","Code actuel incorrect (encore ","✓ Code secret changé. Utilisez le nouveau code la prochaine fois.","Adresse enregistrée ✔","Pas encore de produit pour « "," » : la boutique lira votre liste.","Vous cherchez peut-être :"," ajouté (","Prenez d'abord la photo de l'ordonnance.","Lien incomplet : demandez le lien ou le code QR à la boutique.","Suivre ma dernière commande","8 à 14 caractères","au moins 1 MAJUSCULE (A-Z)","au moins 1 minuscule (a-z)","au moins 1 chiffre (0-9)","au moins 1 caractère spécial (! ? @ # $ % & * - _ .)","pas d'espace","👁 Afficher le code","🙈 Cacher le code"," heure(s). Vous aurez 48 heures pour rapporter la marchandise ; une fois reçue, "," articles"," jours"," places","Fermer","Pharmacie","Aujourd'hui","Demain","libre","Langue"];
  var LANGUES = [["fr", "Français", "ltr", "fr-FR", 1, false], ["en", "English", "ltr", "en-GB", 1, false], ["ar", "العربية", "rtl", "ar", 1, false], ["de", "Deutsch", "ltr", "de-DE", 1, false], ["zh", "中文", "ltr", "zh-CN", 1, false], ["es", "Español", "ltr", "es-ES", 1, false], ["it", "Italiano", "ltr", "it-IT", 1, false], ["tr", "Türkçe", "ltr", "tr-TR", 1, false], ["bm", "Bamanankan", "ltr", "fr-FR", 1, true], ["ff", "Fulfulde", "ltr", "fr-FR", 1, true], ["dgo", "Dogon", "ltr", "fr-FR", 0, true], ["snk", "Sooninkanxanne", "ltr", "fr-FR", 0, true]];            // [code, nom, sens, locale]
  var lire = function () { try { return localStorage.getItem("bm_langue"); } catch (e) { return null; } };
  var ecrire = function (v) { try { localStorage.setItem("bm_langue", v); } catch (e) { } };
  var demande = (new URLSearchParams(location.search).get("langue") || lire() || (navigator.language || "fr").slice(0, 2)).toLowerCase();
  var L = LANGUES.filter(function (x) { return x[0] === demande && x[4]; })[0] || LANGUES[0];
  window.BM_LANGUE = L[0]; window.BM_LOC = L[3];
  document.documentElement.lang = L[0];
  if (L[2] === "rtl") document.documentElement.dir = "rtl";

  var EXACT = null, FRAG = [], TR = [];
  function preparer(tab) {
    TR = tab; EXACT = new Map();
    for (var i = 0; i < CLES.length; i++) {
      if (!tab[i]) continue;
      var t = CLES[i].trim();
      if (!EXACT.has(t)) EXACT.set(t, i);
      // morceaux de phrases collés par la page (« Aucun produit trouvé pour « » + mot…) : remplacés à l'intérieur du texte
      if (t.length >= 4 && (CLES[i] !== t || t.indexOf(" ") > 0)) FRAG.push(i);
    }
    FRAG.sort(function (a, b) { return CLES[b].length - CLES[a].length; });
  }
  function traduire(s) {
    if (!EXACT || !s) return s;
    var t = s.trim(); if (!t) return s;
    var tn = t.replace(/\s+/g, " ");
    if (EXACT.has(tn)) { var i = EXACT.get(tn), d = s.indexOf(t); return s.slice(0, d) + TR[i].trim() + s.slice(d + t.length); }
    var r = s, change = false;
    for (var k = 0; k < FRAG.length; k++) {
      var f = CLES[FRAG[k]];
      if (r.indexOf(f) >= 0) { r = r.split(f).join("\u0001" + FRAG[k] + "\u0002"); change = true; }
    }
    return change ? r.replace(/\u0001(\d+)\u0002/g, function (_, n) { return TR[+n]; }) : s;
  }
  window.BM_T = traduire;
  var fait = new WeakMap(), ATTR = ["placeholder", "aria-label", "title", "alt", "label"];
  function exclu(el) {
    for (; el && el.nodeType === 1; el = el.parentNode) {
      var n = el.nodeName;
      if (n === "SCRIPT" || n === "STYLE" || n === "TEXTAREA" || el.hasAttribute("data-nt") || el.isContentEditable) return true;
      if (el.id === "bmLangues") return true;
    }
    return false;
  }
  function texte(n) {
    if (fait.get(n) === n.data || exclu(n.parentNode)) return;
    var v = traduire(n.data); if (v !== n.data) n.data = v; fait.set(n, n.data);
  }
  function attributs(el) {
    if (exclu(el)) return;
    for (var i = 0; i < ATTR.length; i++) {
      var a = el.getAttribute(ATTR[i]); if (!a) continue;
      var v = traduire(a); if (v !== a) el.setAttribute(ATTR[i], v);
    }
    if (el.nodeName === "INPUT" && (el.type === "button" || el.type === "submit") && el.value) { var w = traduire(el.value); if (w !== el.value) el.value = w; }
  }
  function parcourir(racine) {
    if (racine.nodeType === 3) return texte(racine);
    if (racine.nodeType !== 1 && racine.nodeType !== 9) return;
    if (racine.nodeType === 1) attributs(racine);
    var it = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = it.nextNode())) { if (n.nodeType === 3) texte(n); else attributs(n); }
  }
  function demarrer() {
    parcourir(document.documentElement);
    document.title = traduire(document.title);
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "characterData") texte(m.target);
        else if (m.type === "attributes") attributs(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) parcourir(m.addedNodes[j]);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
    var a = window.alert, c = window.confirm, p = window.prompt;
    window.alert = function (m) { return a.call(window, traduire(String(m))); };
    window.confirm = function (m) { return c.call(window, traduire(String(m))); };
    window.prompt = function (m, d) { return p.call(window, traduire(String(m)), d); };
  }
  if (L[0] !== "fr") {
    var s = document.createElement("script");
    s.src = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/langues\.js.*$/, "") : "") + "lang-" + L[0] + ".js";
    s.onload = function () {
      preparer(window.BM_TRAD || []);
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
    };
    document.head.appendChild(s);
  }

  // ---- le bouton 🌐 et la liste des langues
  function bouton() {
    var b = document.createElement("div"); b.id = "bmLangues";
    b.style.cssText = "position:fixed;top:8px;" + (L[2] === "rtl" ? "left" : "right") + ":8px;z-index:9999;font:14px system-ui,sans-serif";
    var t = document.createElement("button"); t.type = "button";
    t.textContent = "🌐 " + L[1]; t.setAttribute("aria-label", "Langue / Language");
    t.style.cssText = "background:#fff;border:1px solid #bbb;border-radius:18px;padding:6px 10px;box-shadow:0 1px 4px rgba(0,0,0,.15);cursor:pointer";
    var liste = document.createElement("div");
    liste.style.cssText = "display:none;margin-top:4px;background:#fff;border:1px solid #bbb;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.2);overflow:hidden;max-height:70vh;overflow-y:auto";
    var titre = false;
    LANGUES.forEach(function (x) {
      if (x[5] && !titre) {          // les langues nationales, à la suite, sous un petit titre
        titre = true; var h = document.createElement("div"); h.textContent = "🇲🇱 Mali";
        h.style.cssText = "padding:6px 14px;font-size:12px;color:#666;background:#f5f5f5;border-bottom:1px solid #eee";
        liste.appendChild(h);
      }
      var o = document.createElement("button"); o.type = "button"; o.textContent = (x[0] === L[0] ? "✓ " : "") + x[1] + (x[4] ? "" : " — bientôt / soon");
      if (!x[4]) { o.disabled = true; o.style.opacity = "0.5"; }
      o.dir = x[2]; o.lang = x[0];
      o.style.cssText = "display:block;width:100%;text-align:start;background:" + (x[0] === L[0] ? "#e8f5e9" : "#fff") + ";border:0;border-bottom:1px solid #eee;padding:10px 14px;font-size:15px;cursor:pointer";
      o.onclick = function () {
        ecrire(x[0]);
        var u = new URL(location.href); u.searchParams.delete("langue"); location.replace(u.toString());
      };
      liste.appendChild(o);
    });
    t.onclick = function () { liste.style.display = liste.style.display === "none" ? "block" : "none"; };
    document.addEventListener("click", function (e) { if (!b.contains(e.target)) liste.style.display = "none"; });
    b.appendChild(t); b.appendChild(liste); document.body.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bouton); else bouton();
})();
