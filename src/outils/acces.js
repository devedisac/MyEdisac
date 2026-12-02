// Droits d'accès aux onglets : table « access » de l'API (un booléen par colonne),
// renvoyée dans store.state.user.access à la connexion et à chaque renouvellement du jeton.

// Onglets de la barre d'application, dans l'ordre d'affichage, avec la colonne qui les autorise
export const ONGLETS = [
  { texte: 'Catalogue',      valeur: 'Edisac',         chemin: '/edisac',         droit: 'catalog' },
  { texte: 'Fripe',          valeur: 'Fripe',          chemin: '/fripe',          droit: 'frep' },
  { texte: 'Reception',      valeur: 'Reception',      chemin: '/reception',      droit: 'reception' },
  { texte: 'Validation',     valeur: 'Validation',     chemin: '/validation',     droit: 'validation' },
  { texte: 'Negoce',         valeur: 'Negoce',         chemin: '/negoce',         droit: 'negoce' },
  { texte: 'Frep',           valeur: 'Frep',           chemin: '/frep',           droit: 'frep' },
  { texte: 'Import',         valeur: 'Import',         chemin: '/import',         droit: 'frep' },
  { texte: 'Importxt',       valeur: 'Importxt',       chemin: '/importxt',       droit: 'frep' },
  { texte: 'Achat',          valeur: 'achat',          chemin: '/achat',          droit: 'frep' },
  { texte: 'CRM',            valeur: 'Stats',          chemin: '/crm',            droit: 'crm' },
  { texte: 'Classification', valeur: 'Classification', chemin: '/classification', droit: 'classification' },
  { texte: 'Inventaire',     valeur: 'Inventaire',     chemin: '/inventaire',     droit: 'inventory' },
  { texte: 'Tickets',        valeur: 'Ventes',         chemin: '/ventes',         droit: 'sales' },
  { texte: 'Transferts',     valeur: 'Transferts',     chemin: '/transferts',     droit: 'transfers' },
  { texte: 'Utilisateurs',   valeur: 'Utilisateurs',   chemin: '/users',          droit: 'users' }
]

// Colonnes de la table access, avec les onglets que chacune ouvre (écran de gestion des utilisateurs)
export const DROITS = [...new Set(ONGLETS.map(o => o.droit))].map(droit => ({
  droit,
  onglets: ONGLETS.filter(o => o.droit === droit).map(o => o.texte)
}))
// Droits sans onglet (colonnes de la table access qui ne donnent pas accès à une page)
  .concat([{ droit: 'alerte', onglets: ['E-mails d\'alerte article (acheteur)'] }])
export const accesVide = () => Object.fromEntries(DROITS.map(d => [d.droit, false]))

// Droit exigé par un chemin (undefined : page libre, ex. /home, /login, /negoce/:token)
export const droitDuChemin = (chemin) => ONGLETS.find(o => o.chemin === chemin)?.droit

export const aAcces = (user, droit) => !droit || user?.access?.[droit] === true

export const ongletsAutorises = (user) => ONGLETS.filter(o => aAcces(user, o.droit))

// Page d'arrivée : celle habituelle du groupe si elle est autorisée, sinon le premier onglet autorisé
const PAGE_DU_GROUPE = { B: '/validation', C: '/reception', AGENT: '/negoce' }
export function pageAccueil(user) {
  const preferee = PAGE_DU_GROUPE[user?.groupe]
  if (preferee && aAcces(user, droitDuChemin(preferee))) return preferee
  if (user?.groupe === 'A') return '/home'
  return ongletsAutorises(user)[0]?.chemin || '/home'
}
