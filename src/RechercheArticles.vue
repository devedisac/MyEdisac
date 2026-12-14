<template>
  <v-sheet style="margin-top: 2em; margin-left: 2em" width="200">
    <v-form @submit.prevent="getArticles">
      <v-text-field
        clearable
        type="date"
        v-model="date"
        label="Date"
        density="compact"
        variant="outlined"
      />
      <v-combobox
        label="Point de vente"
        :items="itemsEtabs"
        v-model="store.state.etablissement"
        variant="outlined"
        density="compact"
      />

      <!-- <barcodeScanner /> -->

      <v-text-field
        clearable
        v-model="filtreParams.reference"
        label="Article"
        variant="outlined"
        density="compact"
        @change="store.commit('addBarcode', $event.target.value)"
      />

      <v-combobox clearable chips multiple label="marques" :items="store.state.marques"
                  v-model="filtreParams.code_marque" variant="outlined" density="compact" />
      <v-combobox clearable chips multiple label="Thèmes" :items="itemsThemes"
                  v-model="filtreParams.code_theme" variant="outlined" density="compact" />
      <v-combobox clearable chips multiple label="Rayons" :items="itemsRayons"
                  v-model="filtreParams.code_rayon" variant="outlined" density="compact" />
      <v-combobox clearable chips multiple label="Familles" :items="itemsFamilles"
                  v-model="filtreParams.code_famille" variant="outlined" density="compact" />
      <v-combobox clearable chips multiple label="SousFamilles" :items="itemsSousFamilles"
                  v-model="filtreParams.code_sousfamille" variant="outlined" density="compact" />
      <v-combobox clearable chips multiple label="Collections" :items="itemsCollections"
                  v-model="filtreParams.collection" variant="outlined" density="compact" />
      <v-autocomplete clearable chips multiple label="promo" :items="itemsPromo"
                  item-title="title" item-value="value" :return-object="false"
                  :loading="chargementPeriodes"
                  v-model="filtreParams.type_promo" variant="outlined" density="compact"
                  @update:model-value="setPromo">
        <template #chip="{ props: p, item }"><v-chip v-bind="p" :text="item.value" /></template>
      </v-autocomplete>

      <v-checkbox label="Stock?" style="margin-top: -10px" v-model="filtreParams.enStock" density="compact" />
      <v-checkbox label="MonStock?" style="margin-top: -30px" v-model="filtreParams.monStock" density="compact"
                  @update:model-value="v => { if (v) filtreParams.enStock = true }" />
      <v-checkbox label="Promo?" style="margin-top: -30px" v-model="filtreParams.promo" density="compact"
                  @update:model-value="v => { if (!v) filtreParams.type_promo = null }" />
      <v-checkbox label="Alerte?" style="margin-top: -30px" v-model="filtreParams.alerte" density="compact"
                  title="Seulement les articles signalés aux acheteurs" />

      <v-btn class="mt-2" block type="submit" :loading="chargement">Submit</v-btn>
      <v-overlay v-model="store.state.waiting" />
    </v-form>
  </v-sheet>

  <v-snackbar v-model="snackbar" :color="snackbarColor" :timeout="majEnCours ? -1 : 3000" location="top">
    <v-progress-linear v-if="majEnCours" :model-value="progression" striped height="15" color="deep-orange">
      <template #default="{ value }"><span>{{ Math.round(value) }}%</span></template>
    </v-progress-linear>
    <div>{{ snackbarMessage }}</div>
    <template v-if="!majEnCours" #actions>
      <v-btn color="white" variant="text" @click="snackbar = false">Fermer</v-btn>
    </template>
  </v-snackbar>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import store from './store'
import barcodeScanner from './barcodeScanner.vue'
import router from './router'
import { etabPrix } from './outils/cegid'
import { codesPromo, libellePeriode, chargementPeriodes } from './outils/periodesPromo'
import { chargerEtablissements, tousLesCodes } from './outils/etablissements'
import { listeCollections } from './outils/collections'
// Recherche goapi et mise à jour prix/stock/répartition : code commun avec components/Home.vue
import { chercherArticles, chargerArticlesDansStore, rafraichirPrixEtStock, aujourdhui } from './outils/rechercheArticles'

// ------------------------------------------------------------ Constantes ---

// Codes promo : périodes de prix Cegid « promotion » de l'établissement (outils/periodesPromo.js,
// partagé avec Color.vue ; liste de secours si Cegid ne répond pas)
const itemsPromo = computed(() => codesPromo().map(code => ({ value: code, title: libellePeriode(code) })))
const itemsCollections = computed(() => listeCollections())   // Cegid : 2 années passées → futures, + PER
// Établissements ouverts dans Cegid (GET /api/etablissements), dans l'ordre des groupes
const itemsEtabs = computed(() => tousLesCodes())
chargerEtablissements()

// ---------------------------------------------------------------- État ---
const filtreParams = ref({
  code_marque: null,
  code_theme: null,
  code_rayon: null,
  code_famille: null,
  code_sousfamille: null,
  reference: null,
  collection: null,
  type_promo: null,
  promo: null,
  enStock: true,
  monStock: null,
  alerte: null,   // true : seulement les articles avec une alerte acheteurs (goapi p_alerte)
})
const chargement = ref(false)      // recherche des articles en cours
const majEnCours = ref(false)      // mise à jour prix/stock en cours
const progression = ref(0)

// Date : passe par la mutation au lieu de modifier store.state directement
const date = computed({
  get: () => store.state.date,
  set: v => store.commit('setDate', v),
})

// ------------------------------------------------------------ Snackbar ---
const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
function showSnackbar(message, color = 'success') {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}

// ------------------------------------------------- Listes des filtres ---
/** "731 - ETRIER" ou { code: "731 - ETRIER" } -> "731" */
const codeDe = item => String(item?.code ?? item ?? '').split('-')[0].trim()

const codesMarques = computed(() => (filtreParams.value.code_marque || []).map(codeDe).filter(Boolean))

/**
 * Liste sans doublon à partir des lignes "a|b|c…" du store.
 * colMarque : colonne qui contient le code marque ; format : construit le libellé affiché.
 */
function listeFiltree(source, colMarque, format) {
  const marques = codesMarques.value
  const res = new Set()
  for (const ligne of source || []) {
    const p = String(ligne).split('|').map(s => s.trim())
    if (marques.length && !marques.includes(p[colMarque])) continue
    const libelle = format(p)
    if (libelle) res.add(libelle)
  }
  return [...res]
}
const deux = (a, b) => (a && b ? `${a} - ${b}` : '')

const itemsThemes = computed(() => listeFiltree(store.state.themes, 1, p => p[0]))
const itemsRayons = computed(() => listeFiltree(store.state.rayons, 0, p => deux(p[1], p[2])))
const itemsFamilles = computed(() => listeFiltree(store.state.familles, 0, p => deux(p[2], p[3])))
const itemsSousFamilles = computed(() => listeFiltree(store.state.sousFamilles, 0, p => deux(p[3], p[4])))

function setPromo() {
  filtreParams.value.promo = filtreParams.value.type_promo?.length ? true : null
}

// --------------------------------------------------- Recherche articles ---
/** ["731 - ETRIER", "812 - X"] -> "{731,812}" (tableau PostgreSQL) */
const versListe = v => (v?.length ? `{${v.map(codeDe)}}` : null)

async function getArticles() {
  if (chargement.value) return // évite deux recherches simultanées
  chargement.value = true
  store.commit('updateWaiting')
  const f = filtreParams.value

  try {
    const data = await chercherArticles({
        reference: f.reference?.trim().toUpperCase() || null,
        marques: versListe(f.code_marque),
        themes: versListe(f.code_theme),
        rayons: versListe(f.code_rayon),
        familles: versListe(f.code_famille),
        sousfamilles: versListe(f.code_sousfamille),
        collections: f.collection?.length ? f.collection : null,
        type_promo: f.type_promo?.length ? f.type_promo : null,
        promo: f.promo || null,
        depot: store.state.etablissement,
        enStock: f.enStock || null,
        monStock: f.monStock || null,
        alerte: f.alerte || null,
    })

    await router.replace({ path: '/edisac' })
    chargerArticlesDansStore(data.articles, router.currentRoute.value.name)

    // sans await : la liste s'affiche, les prix arrivent ensuite.
    // Promo : goapi renvoie tous les articles promo=true de la base ; les prix Cegid font le tri.
    rafraichirPrixEtStock(etabPrix(store.state.etablissement), store.state.date, suiviMaj, {
      promo: !!f.promo,
      typesPromo: f.type_promo?.length ? [...f.type_promo] : [],
    })
  } catch (error) {
    console.error('getArticles :', error.response?.status, error.message)
    showSnackbar(
      error.response?.status === 401 ? 'Session expirée, reconnectez-vous' : 'Erreur lors du chargement des articles',
      'error'
    )
  } finally {
    store.commit('updateWaiting')
    chargement.value = false
  }
}

// ------------------------------------------------ Prix et stock Cegid ---
// Affichage de la mise à jour (le traitement est dans outils/rechercheArticles.js)
const suiviMaj = {
  surDebut: () => {
    progression.value = 0
    majEnCours.value = true
    showSnackbar('Mise à jour des prix, stock et répartition en cours…', 'warning')
  },
  surProgression: p => { progression.value = p },
  surFin: (erreurs, retires = 0) => {
    majEnCours.value = false
    const filtre = retires ? ` — ${retires} article(s) sans promo Cegid retiré(s)` : ''
    showSnackbar(
      (erreurs ? `Prix et stock mis à jour, ${erreurs} appel(s) en erreur` : 'Mise à jour des prix et stock réussie !') + filtre,
      erreurs ? 'warning' : 'success'
    )
  },
}

onMounted(() => {
  date.value = aujourdhui()
})
</script>