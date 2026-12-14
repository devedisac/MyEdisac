// Collections produits, lues dans Cegid via GET /api/collections et partagées par tous les écrans.
// Codes : saison + année (E26 été, H26 hiver, R26 rentrée « RDC ») et PER (permanent).
// Liste de saisie = 2 années passées → dernière collection créée dans Cegid, + PER (réglages dans le .env de l'API).
// Chargée au premier appel ; tant que l'API n'a pas répondu (ou si elle ne répond pas), une liste calculée sert de secours.
import axios from 'axios'
import { ref } from 'vue'
import store from '@/store'

const API_COLLECTIONS = 'https://my.edisac.com/api/collections'
export const SAISONS = { E: 'SPRING - SUMMER', H: 'FALL - WINTER', R: 'BACK TO SCHOOL' }
const ORDRE_SAISONS = ['E', 'H', 'R']

function analyser(id) {
  const m = /^([EHR])(\d{2})$/.exec(String(id || '').trim().toUpperCase())
  if (!m) return { season: null, year: null }
  const aa = Number(m[2])
  return { season: m[1], year: aa >= 90 ? 1900 + aa : 2000 + aa }
}

// Secours (même forme que la réponse de l'API) : année - 2 → année + 1, + PER
function secours() {
  const an = new Date().getFullYear()
  const all = []
  for (const s of ORDRE_SAISONS) for (let a = an - 5; a <= an + 1; a++) {
    const id = s + String(a % 100).padStart(2, '0')
    all.push({ id, description: id, season: s, year: a })
  }
  all.push({ id: 'PER', description: 'PERMANENT', season: null, year: null })
  return { source: 'secours', firstYear: an - 2, all, collections: all.filter(c => !c.season || c.year >= an - 2) }
}

export const collectionsCegid = ref(secours())
let chargement = null

export function chargerCollections(forcer = false) {
  if (chargement && !forcer) return chargement
  chargement = axios.get(API_COLLECTIONS, {
    params: forcer ? { refresh: 1 } : {},
    headers: { Authorization: `Bearer ${store.state.user?.token}` }
  })
    .then(({ data }) => {
      if (data?.success && Array.isArray(data.collections) && data.collections.length) collectionsCegid.value = data
      return collectionsCegid.value
    })
    .catch(error => {
      console.error('Collections : liste de secours utilisée :', error.response?.data?.message || error.message)
      chargement = null   // nouvel essai au prochain appel
      return collectionsCegid.value
    })
  return chargement
}

/**
 * Codes de collection (réactif : à appeler dans un computed).
 * - sans option : liste de saisie (années récentes et futures créées dans Cegid, + PER)
 * - { depuis: 2021 } : historique depuis cette année (+ collections hors saison, ex. PER), pour les filtres
 * - ordre 'saison' (E…, H…, R…, puis PER) ou 'annee' (par année, saisons dans l'ordre de `saisons`)
 */
export function listeCollections({ depuis, ordre = 'saison', saisons = ORDRE_SAISONS } = {}) {
  if (!chargement) chargerCollections()
  const d = collectionsCegid.value
  const source = depuis === undefined ? d.collections : d.all.filter(c => !c.season || c.year >= depuis)
  const enPlus = d.collections.filter(c => !c.season).map(c => c.id)      // PER (réglé dans l'API)
  const saisonnieres = source.filter(c => c.season && saisons.includes(c.season))
  if (ordre === 'annee') {
    saisonnieres.sort((a, b) => a.year - b.year || saisons.indexOf(a.season) - saisons.indexOf(b.season))
  }
  return [...saisonnieres.map(c => c.id), ...enPlus]
}

/** Liste de saisie : la collection actuelle de l'article en premier, puis les autres (sans doublon). */
export function collectionsAvec(actuelle, options) {
  const liste = listeCollections(options)
  return actuelle ? [actuelle, ...liste.filter(c => c !== actuelle)] : liste
}

/** Libellé de la saison : 'H26' → 'FALL - WINTER 2026' ; PER ou code inconnu → '' */
export function libelleSaison(code) {
  const { season, year } = analyser(code)
  return season ? `${SAISONS[season]} ${year}` : ''
}

/** Libellé Cegid : 'H26' → 'HIVER 2026', 'PER' → 'PERMANENT' ; sinon le code */
export const libelleCollection = code => collectionsCegid.value.all.find(c => c.id === code)?.description || code
