// Recherche d'articles (goapi /articlesdeep) et mise à jour des prix, stock et répartition Cegid.
// Code commun à RechercheArticles.vue (barre de recherche) et components/Home.vue (alertes de l'acheteur).
import axios from 'axios'
import store from '../store'
// File d'attente Cegid commune avec CodeArticle.vue (10 appels simultanés au maximum pour toute la page)
import { appelY2, decouper, LIMITE_PRIX, LIMITE_STOCK } from './cegid'

export const API_ARTICLES = 'https://my.edisac.com/goapi/articlesdeep'

export const aujourdhui = () => new Date().toLocaleDateString('sv-SE') // AAAA-MM-JJ en heure locale

/** Appelle goapi : renvoie { articles: { marque: { theme: { reference: { codebarre: article } } } }, ... } */
export async function chercherArticles(params) {
  const { data } = await axios.get(API_ARTICLES, {
    headers: { Authorization: `Bearer ${store.state.user.token}` },
    params,
  })
  return data
}

/** Place les articles dans le store, comme après une recherche (page Produits, 100 par page, sauvegarde). */
export function chargerArticlesDansStore(articles, nomComposant = 'produits') {
  store.state.mode = ''
  store.commit('addArticles', articles)
  store.state.currentPage = 1
  store.state.itemsPerPage = 100
  store.commit('setArticlesBackUp', structuredClone(articles))
  store.commit('updateComponent', nomComposant)
}

/** codebarre -> position de l'article dans store.state.articles[marque][theme][reference][codebarre] */
function indexerArticles() {
  const index = new Map()
  for (const marque in store.state.articles)
    for (const theme in store.state.articles[marque])
      for (const reference in store.state.articles[marque][theme])
        for (const barcode in store.state.articles[marque][theme][reference])
          index.set(barcode, { marque, theme, reference })
  return index
}
const articleDe = (pos, barcode) => store.state.articles[pos.marque]?.[pos.theme]?.[pos.reference]?.[barcode]

/**
 * Met à jour prix, stock et répartition Cegid de tous les articles du store.
 * @param {object} suivi  surDebut(), surProgression(pourcentage), surFin(erreurs, retires) : facultatifs (affichage)
 * @param {object} filtre { promo, typesPromo } : recherche « Promo? » — goapi renvoie tous les articles promo=true
 *                        de la base ; on ne garde que ceux en promo d'après les prix Cegid (et du type demandé)
 */
export async function rafraichirPrixEtStock(etablissement, dateJour, suivi = {}, filtre = {}) {
  const index = indexerArticles()
  const codes = [...index.keys()]
  if (!codes.length) return

  const lotsPrix = decouper(codes, LIMITE_PRIX)
  const lotsStock = decouper(codes, LIMITE_STOCK)
  const lotsRepart = decouper(codes, LIMITE_STOCK) // inventory-quantities : même limite de 21
  const total = lotsPrix.length + lotsStock.length + lotsRepart.length
  let faits = 0
  let erreurs = 0
  const avancer = () => { suivi.surProgression?.((100 * ++faits) / total) }

  const prixCegid = new Map() // codebarre -> { enPromo, periodId } (codes dont Cegid a renvoyé le prix)

  suivi.surDebut?.()

  // Prix
  // appelY2 passe par la file commune : on peut lancer tous les lots, ils partent 10 par 10
  const prix = Promise.all(lotsPrix.map(async lot => {
    try {
      const { data } = await appelY2(`/stores/${etablissement}/selling-prices/v1`, {
        taxExcluded: false, date: dateJour, barcodes: lot,
      })
      for (const p of data?.prices ?? []) {
        const pos = index.get(p.barcode)
        if (!pos) continue
        const enPromo = p.unitPrice.base !== p.unitPrice.current
        store.commit('updateArticlePrice', {
          marque: pos.marque, theme: pos.theme, reference: pos.reference, barcode: p.barcode,
          vte_euro: p.unitPrice.base.toFixed(2),
          prix_promo: enPromo ? p.unitPrice.current.toFixed(2) : 0,
          type_promo: enPromo ? p.periodId : '',
        })
        prixCegid.set(p.barcode, { enPromo, periodId: p.periodId || '' })
      }
    } catch (error) {
      erreurs++
      console.error('selling-prices : lot en échec', error.response?.status, error.message)
    } finally {
      avancer()
    }
  }))

  // Stock
  const stock = Promise.all(lotsStock.map(async lot => {
    try {
      const { data } = await appelY2('/available-quantities/v1', { barcodes: lot })
      for (const entry of Object.values(data ?? {})) {
        const pos = index.get(entry.barcode)
        if (!pos) continue
        const qtes = {}
        for (const s of entry.stores ?? []) qtes[s.id] = s.physicalQty
        store.commit('updateArticleStock', { ...pos, barcode: entry.barcode, stock: qtes })
      }
    } catch (error) {
      erreurs++
      console.error('available-quantities : lot en échec', error.response?.status, error.message)
    } finally {
      avancer()
    }
  }))

  // Répartition (minimum de réassort par magasin) de tous les articles trouvés
  const repartition = Promise.all(lotsRepart.map(async lot => {
    try {
      const { data } = await appelY2('/inventory-quantities/v1', { fields: 'Replenishment', barcodes: lot })
      for (const entry of data ?? []) {
        const pos = index.get(entry.barcode)
        if (!pos) continue
        const repart = {}
        for (const s of entry.stores ?? []) {
          const mini = s.warehouses?.[0]?.replenishment?.minimumInventoryQuantity
          const maxi = s.warehouses?.[0]?.replenishment?.maximumInventoryQuantity
          if (mini && s.id!='DEPO') repart[s.id] = mini
          if (mini && maxi && s.id=='DEPO'){
            repart.DMIN = mini
            repart.DMAX = maxi
          }
        }
        store.commit('updateArticleRepartition', { ...pos, barcode: entry.barcode, repart })
      }
    } catch (error) {
      erreurs++
      console.error('inventory-quantities (répartition) : lot en échec', error.response?.status, error.message)
    } finally {
      avancer()
    }
  }))

  await Promise.all([prix, stock, repartition])

  // Filtre promo après tous les appels (les mises à jour de stock visent encore les articles retirés)
  let retires = 0
  if (filtre.promo) {
    const types = (filtre.typesPromo || []).map(t => String(t).trim()).filter(Boolean)
    const aRetirer = codes.filter(code => {
      const p = prixCegid.get(code)
      if (!p) return false // prix Cegid non reçu (lot en erreur) : on ne sait pas, on garde
      return !p.enPromo || (types.length > 0 && !types.includes(p.periodId))
    })
    if (aRetirer.length) store.commit('removeArticles', aRetirer)
    retires = aRetirer.length
  }

  // Sous-filtres (promo, collection, couleur, taille) d'après les articles restants
  const sub = { promo: new Set(), collec: new Set(), couleur: new Set(), taille: new Set() }
  for (const [code, pos] of index) {
    const a = articleDe(pos, code)
    if (!a) continue
    const p = prixCegid.get(code)
    if (p?.enPromo && p.periodId) sub.promo.add(p.periodId)
    if (a.collection) sub.collec.add(a.collection)
    if (a.code_couleur) sub.couleur.add(a.code_couleur)
    if (a.taille) sub.taille.add(a.taille)
  }
  store.commit('setSubTypeMap', {
    promo: [...sub.promo],
    collec: [...sub.collec],
    couleur: [...sub.couleur],
    taille: [...sub.taille],
  })
  suivi.surFin?.(erreurs, retires)
  return erreurs
}

/** Garde seulement les références dont un article a pour acheteur ce nom (casse et espaces ignorés). */
export function filtrerParAcheteur(articles, nom) {
  const cible = String(nom || '').trim().toLowerCase()
  const resultat = {}
  if (!cible) return resultat
  for (const marque in articles || {})
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme]) {
        const lignes = articles[marque][theme][reference]
        if (!Object.values(lignes).some(a => String(a.acheteur || '').trim().toLowerCase() === cible)) continue
        resultat[marque] ??= {}
        resultat[marque][theme] ??= {}
        resultat[marque][theme][reference] = lignes
      }
  return resultat
}
