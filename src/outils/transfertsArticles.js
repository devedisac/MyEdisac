// Demandes de transfert en cours (TransferRequest, quantité restante) de toutes les boutiques,
// lues en un seul appel à GET /api/transfert?allStores=1 et rangées dans le champ `transfer` de chaque
// code-barres du store : expéditeur en négatif, destinataire en positif
// (transfert DEPO → MN01 d'une pièce : DEPO = -1, MN01 = 1).
// Le champ `transferDetail` donne, par établissement, les documents concernés (infobulle de Color.vue) :
// « DEPO→MN01-12345-15/12/2026 : 1 - CRD » (expéditeur→destinataire-numéro-date de livraison : quantité restante - type : CRD, WEB 4202901, STD…).
// Chargées au montage de Produits.vue ; relues au plus toutes les 2 minutes (bouton « Transfert » de CodeArticle).
import axios from 'axios'
import store from '@/store'

const API_TRANSFERT = 'https://my.edisac.com/api/transfert'
export const SEMAINES_TRANSFERT = 6              // demandes des 6 dernières semaines (aussi pour la fiche quantités)
const DUREE_CACHE_MS = 2 * 60 * 1000

let cache = { parCode: null, details: {}, transferts: [], quand: 0 }
let enCours = null

/** { codebarre: { etab: quantité signée } } à partir des documents renvoyés par GET /transfert */
export function transfertsParCodeBarre(transferts) {
  const parCode = {}
  for (const t of transferts || []) {
    const expediteur = t.sender?.warehouse?.id || t.sender?.id || ''
    const destinataire = t.recipient?.warehouse || ''
    for (const l of t.lines || []) {
      const qte = Number(l.remainingQuantity) || 0
      if (!l.barcode || !qte) continue
      const ligne = (parCode[l.barcode] ||= {})
      if (expediteur) ligne[expediteur] = (ligne[expediteur] || 0) - qte
      if (destinataire) ligne[destinataire] = (ligne[destinataire] || 0) + qte
    }
  }
  return parCode
}

// Type du transfert (table libre 1) : MEP → CRD (crossdock) ; WEB → WEB + 7 derniers caractères du libellé complémentaire
// de la ligne (n° de commande, ex. WEB 4202901) ; autre valeur (STD…) telle quelle ; vide → rien
function typeTransfert(t, ligne) {
  const table1 = String(t.userDefinedTables?.['1'] || '').trim().toUpperCase()
  if (table1 === 'MEP') return 'CRD'
  if (table1 === 'WEB') {
    const fin = String(ligne.additionalDescription || '').trim().slice(-7)
    return fin ? `WEB ${fin}` : 'WEB'
  }
  return table1
}

const dateFr = (iso) => (/^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '') || []).slice(1).reverse().join('/')

/** { codebarre: { etab: ['DEPO→MN01-12345-15/12/2026 : 1', …] } } : documents de chaque établissement (expéditeur et destinataire) */
export function detailsParCodeBarre(transferts) {
  const details = {}
  for (const t of transferts || []) {
    const expediteur = t.sender?.warehouse?.id || t.sender?.id || ''
    const destinataire = t.recipient?.warehouse || ''
    const numero = t.number ?? t.documentNumber ?? ''
    for (const l of t.lines || []) {
      const qte = Number(l.remainingQuantity) || 0
      if (!l.barcode || !qte) continue
      const type = typeTransfert(t, l)
      const texte = `${expediteur || '?'}→${destinataire || '?'}-${numero}-${dateFr(l.deliveryDate || t.deliveryDate) || 'sans date'} : ${qte}${type ? ` - ${type}` : ''}`
      for (const etab of [expediteur, destinataire]) {
        if (etab) (((details[l.barcode] ||= {})[etab]) ||= []).push(texte)
      }
    }
  }
  return details
}

/**
 * Quantité restant à transférer par boutique destinataire, pour une liste de codes-barres
 * (fiche quantités : camembert « Qté demande transfert »). À appeler après chargerTransferts().
 * @returns {{ storeId: string, total: number }[]}
 */
export function demandesParDestinataire(codesBarres) {
  const codes = new Set(codesBarres)
  const parBoutique = {}
  for (const t of cache.transferts) {
    const boutique = t.recipient?.warehouse || '?'
    for (const l of t.lines || []) {
      if (codes.has(l.barcode)) parBoutique[boutique] = (parBoutique[boutique] || 0) + (Number(l.remainingQuantity) || 0)
    }
  }
  return Object.entries(parBoutique).map(([storeId, total]) => ({ storeId, total })).filter(i => i.total > 0)
}

/** Range les transferts déjà lus dans les articles du store (après une nouvelle recherche, sans nouvel appel). */
export function appliquerTransferts() {
  if (cache.parCode) store.commit('setAllTransfers', { quantities: cache.parCode, details: cache.details })
}

/** Lit les demandes de transfert (sauf si lues il y a moins de 2 min) et les range dans les articles. */
export function chargerTransferts({ forcer = false } = {}) {
  if (!forcer && cache.parCode && Date.now() - cache.quand < DUREE_CACHE_MS) {
    appliquerTransferts()
    return Promise.resolve(cache.parCode)
  }
  if (enCours) return enCours
  enCours = axios.get(API_TRANSFERT, {
    headers: { Authorization: `Bearer ${store.state.user?.token}` },
    params: { allStores: 1, type: 'TransferRequest', weeks: SEMAINES_TRANSFERT },
  })
    .then(({ data }) => {
      cache = {
        parCode: transfertsParCodeBarre(data.transfers),
        details: detailsParCodeBarre(data.transfers),
        transferts: data.transfers || [],
        quand: Date.now(),
      }
      appliquerTransferts()
      return cache.parCode
    })
    .finally(() => { enCours = null })
  return enCours
}
