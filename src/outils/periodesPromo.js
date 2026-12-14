// Codes promo : périodes de prix Cegid « promotion » d'un établissement (GET /stores/{etab}/price-list-periods/v1).
// Un seul appel par établissement pour toute l'application (Color.vue est affiché une fois par ligne),
// chargé à la première lecture. Liste de secours tant que Cegid n'a pas répondu ou en cas d'erreur.
import { ref } from 'vue'
import store from '../store'
import { appelY2, etabPrix, dateFR } from './cegid'

export const CODES_PROMO_SECOURS = ['PBG', 'OUTLET', 'BF', 'SOLVP', 'SOLD1', 'SOLD2', 'SOLD3', 'BRADER', 'PGUESS', 'BAG', 'EXTRA']
const DELAI_NOUVEL_ESSAI_MS = 60 * 1000

const parEtab = ref({})          // etab Cegid -> [{ id, description, dateRange, ... }] (promotion: true)
export const chargementPeriodes = ref(false)
const enCours = new Map()        // etab -> promesse en cours
const echecs = new Map()         // etab -> heure du dernier échec

/** Charge (une fois) les périodes promo de l'établissement ; forcer : relit Cegid. */
export function chargerPeriodesPromo(etabBrut = store.state.etablissement, forcer = false) {
  const etab = etabPrix(etabBrut)
  if (!etab || !store.state.user?.token_y2) return Promise.resolve([])
  if (!forcer && parEtab.value[etab]) return Promise.resolve(parEtab.value[etab])
  if (!forcer && Date.now() - (echecs.get(etab) || 0) < DELAI_NOUVEL_ESSAI_MS) return Promise.resolve([])
  if (enCours.has(etab)) return enCours.get(etab)

  chargementPeriodes.value = true
  const promesse = appelY2(`/stores/${etab}/price-list-periods/v1`)
    .then(({ data }) => {
      const liste = (Array.isArray(data) ? data : [])
        .filter(p => p?.promotion === true && p.id)
        // les plus récentes d'abord (date de fin décroissante)
        .sort((a, b) => String(b.dateRange?.endDate || '').localeCompare(String(a.dateRange?.endDate || '')))
      parEtab.value = { ...parEtab.value, [etab]: liste }
      echecs.delete(etab)
      return liste
    })
    .catch(e => {
      console.error('price-list-periods :', etab, e.response?.status, e.message)
      echecs.set(etab, Date.now())
      return []
    })
    .finally(() => {
      enCours.delete(etab)
      chargementPeriodes.value = enCours.size > 0
    })
  enCours.set(etab, promesse)
  return promesse
}

/** Périodes promo Cegid de l'établissement (réactif ; lance le chargement si besoin). [] tant que non chargées. */
export function periodesPromo(etabBrut = store.state.etablissement) {
  const etab = etabPrix(etabBrut)
  const liste = parEtab.value[etab]
  if (!liste) {
    void store.state.user?.token_y2                       // dépendance : recalculé quand le jeton arrive
    queueMicrotask(() => chargerPeriodesPromo(etabBrut))  // hors du computed appelant (pas d'écriture pendant le rendu)
  }
  return liste || []
}

/** Codes promo de l'établissement (Cegid, sinon liste de secours). */
export function codesPromo(etabBrut = store.state.etablissement) {
  const liste = periodesPromo(etabBrut)
  return liste.length ? liste.map(p => p.id) : CODES_PROMO_SECOURS
}

/** "SOLD1 — SOLDES D1 (24/06/2026 → 28/07/2026)" ; le code seul si la période est inconnue. */
export function libellePeriode(code, etabBrut = store.state.etablissement) {
  const p = periodesPromo(etabBrut).find(x => x.id === code)
  if (!p) return code
  return `${p.id} — ${p.description} (${dateFR(p.dateRange?.startDate) || '?'} → ${dateFR(p.dateRange?.endDate) || '?'})`
}
