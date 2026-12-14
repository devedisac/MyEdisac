// Établissements ouverts (Cegid), classés dans les groupes MyEdisac : chargés une fois depuis
// GET /api/etablissements et partagés par tous les composants.
// Tant que l'API n'a pas répondu (ou si elle ne répond pas), la liste de SECOURS ci-dessous est utilisée.
import axios from 'axios'
import { ref } from 'vue'
import store from '@/store'

const API_ETABLISSEMENTS = 'https://my.edisac.com/api/etablissements'

// Même forme que la réponse de l'API (groups dans l'ordre des colonnes)
const GROUPES_SECOURS = [
  { key: 'depot', cle: 'depot', label: 'Dépôt', stores: ['DEPO', 'DWEB'] },
  { key: 'france', cle: 'edisacFranceCol', label: 'France', stores: ['DK03', 'MN01', 'EN11', 'FT04', 'LI02', 'RO06', 'AR09', 'CO18', 'HB21'] },
  { key: 'belgique', cle: 'edisacBelgiqueCol', label: 'Belgique', stores: ['BR08', 'NP19', 'GE22', 'OO10'] },
  { key: 'longchamp', cle: 'etabLcCol', label: 'Longchamp', stores: ['LO07'] },
  { key: 'etrier', cle: 'etabEtrierCol', label: 'Etrier', stores: ['CA24', 'VX05', 'PR25'] },
  { key: 'reflex', cle: 'etabReflexCol', label: 'Reflex', stores: ['WEDI', 'WEBE', 'WENL', 'WETR', 'WOOM', 'WCAM', 'WAMZ'] },
  { key: 'ad', cle: 'etabADCol', label: 'AD', stores: ['DEFEC', 'DEPAD', 'LITIG', 'NEGO', 'PHOTO', 'RECEP', 'NGEXT', 'SHOPR'] },
  { key: 'autres', cle: 'autres', label: 'Autres', stores: [] }
]
// Filiale Cegid des boutiques France (6 = Edisac Nord, 7 = Edisac PDC) : sert à séparer Nord et PDC
const FILIALES_SECOURS = { AR09: '7', CO18: '7', HB21: '7' }
const SECOURS = {
  source: 'secours',
  updated: null,
  groups: GROUPES_SECOURS,
  stores: GROUPES_SECOURS.flatMap(g => g.stores.map(id => ({
    id, description: id, group: g.key, subsidiaryId: FILIALES_SECOURS[id] || (g.key === 'france' ? '6' : '')
  }))),
  shoeStores: ['MN01', 'HB21', 'RO06'],
  priceStores: { DEPO: 'WEDI', DWEB: 'WEDI' }
}

/** Liste courante (réactive) : { source, updated, stores, groups, shoeStores } */
export const etablissements = ref(SECOURS)

let chargement = null
/** Charge la liste une seule fois (appels suivants : même promesse). forcer = true : relit l'API. */
export function chargerEtablissements(forcer = false) {
  if (chargement && !forcer) return chargement
  chargement = axios.get(API_ETABLISSEMENTS, {
    params: forcer ? { refresh: 1 } : {},
    headers: { Authorization: `Bearer ${store.state.user?.token}` }
  })
    .then(({ data }) => {
      if (data?.success && Array.isArray(data.stores) && data.stores.length) etablissements.value = data
      return etablissements.value
    })
    .catch(error => {
      console.error('Établissements : liste de secours utilisée :', error.response?.data?.message || error.message)
      chargement = null   // nouvel essai au prochain appel
      return etablissements.value
    })
  return chargement
}

/** Codes d'un groupe ('france', 'belgique', 'longchamp', 'etrier', 'reflex', 'ad', 'depot', 'autres') */
export const groupe = key => etablissements.value.groups.find(g => g.key === key)?.stores || []
/** Tous les codes, dans l'ordre des groupes */
export const tousLesCodes = () => etablissements.value.stores.map(s => s.id)
/** Libellé Cegid (ex. 'EDISAC MONT NOIR'), sinon le code */
export const libelle = code => etablissements.value.stores.find(s => s.id === code)?.description || code
/**
 * Colonnes par filiale de CodeArticle.vue (en-tête) et Color.vue (lignes) : les deux écrans utilisent
 * cette même fonction, l'en-tête et les lignes restent donc alignés.
 * France = Nord (filiale Cegid autre que 7) puis PDC (filiale 7).
 */
export function colonnesFiliales() {
  const filiale = code => etablissements.value.stores.find(s => s.id === code)?.subsidiaryId
  const france = groupe('france')
  return {
    depot: groupe('depot'),
    frNord: france.filter(c => filiale(c) !== '7'),
    pdc: france.filter(c => filiale(c) === '7'),
    be: groupe('belgique'),
    lc: groupe('longchamp'),
    etrier: groupe('etrier'),
    reflex: groupe('reflex'),
    ad: groupe('ad')
  }
}
/**
 * Établissement dont on affiche les prix et promotions (ETAB_TARIF du .env de l'API, défaut DEPO et DWEB → WEDI).
 * Sans établissement : celui de DEPO.
 */
export function etablissementTarif(etab) {
  const tarifs = etablissements.value.priceStores || SECOURS.priceStores
  if (!etab) return tarifs.DEPO || 'DEPO'
  return tarifs[etab] || etab
}
/** Boutiques qui vendent les chaussures (code_rayon C) */
export const boutiquesChaussures = () => etablissements.value.shoeStores || []
