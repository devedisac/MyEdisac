<template>
  <div>
    <v-btn density="compact" color="deep-purple" title="Inventaire par scan" @click="ouvrir">
      <v-icon icon="mdi-clipboard-list-outline"></v-icon>
      <v-badge v-if="totalQte > 0" :content="totalQte" color="red" floating></v-badge>
    </v-btn>

    <v-dialog v-model="dialog" fullscreen persistent>
      <v-card>
        <v-toolbar density="compact" color="deep-purple">
          <v-toolbar-title>Inventaire</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-chip class="mr-2" variant="elevated" color="white">{{ nbArticles }} articles · {{ totalQte }} pièces</v-chip>
          <v-btn icon :disabled="envoi" @click="fermer"><v-icon>mdi-close</v-icon></v-btn>
        </v-toolbar>

        <v-card-text class="pa-3">
          <v-row>
            <!-- Scan -->
            <v-col cols="12" md="5">
              <v-select
                v-model="etablissement"
                :items="itemsEtablissement"
                label="Établissement *"
                variant="outlined"
                density="compact"
                hide-details
                class="mb-3"
                :disabled="envoi"
              ></v-select>

              <div class="zone-camera">
                <LecteurCodeBarres v-if="dialog && scanActif" continu @decode="onScan" />
                <div v-else class="pause">Scan en pause</div>
              </div>

              <div class="d-flex align-center mt-2">
                <v-btn size="small" :color="scanActif ? 'warning' : 'success'" @click="scanActif = !scanActif">
                  <v-icon start>{{ scanActif ? 'mdi-pause' : 'mdi-play' }}</v-icon>
                  {{ scanActif ? 'Pause' : 'Reprendre' }}
                </v-btn>
                <v-spacer></v-spacer>
                <v-text-field
                  v-model="saisie"
                  label="Saisir un code"
                  density="compact"
                  variant="outlined"
                  hide-details
                  inputmode="numeric"
                  style="max-width: 220px"
                  append-inner-icon="mdi-plus"
                  @click:append-inner="ajouterSaisie"
                  @keyup.enter="ajouterSaisie"
                ></v-text-field>
              </div>

              <v-alert
                v-if="dernier"
                class="mt-3"
                :type="dernier.ok ? 'success' : 'error'"
                variant="tonal"
                density="compact"
              >
                {{ dernier.message }}
              </v-alert>
            </v-col>

            <!-- Articles scannés -->
            <v-col cols="12" md="7">
              <v-table fixed-header height="60vh" class="border rounded">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th class="text-center" style="width: 190px">Qté</th>
                    <th class="text-center" style="width: 60px"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="ligne in lignes"
                    :key="ligne.codeBarre"
                    :class="{ 'ligne-recente': ligne.codeBarre === dernierCode }"
                  >
                    <td>
                      <div class="font-weight-medium">{{ ligne.designation }}</div>
                      <div class="text-caption text-grey">
                        {{ ligne.reference }} · {{ ligne.couleur }}<span v-if="ligne.taille"> · {{ ligne.taille }}</span>
                        · {{ ligne.codeBarre }}
                      </div>
                    </td>
                    <td class="text-center">
                      <v-btn icon size="x-small" variant="tonal" :disabled="envoi || ligne.qte <= 1" @click="ligne.qte--">
                        <v-icon>mdi-minus</v-icon>
                      </v-btn>
                      <input
                        class="qte"
                        type="number"
                        min="1"
                        step="1"
                        inputmode="numeric"
                        v-model.number="ligne.qte"
                        :disabled="envoi"
                      />
                      <v-btn icon size="x-small" variant="tonal" :disabled="envoi" @click="ligne.qte++">
                        <v-icon>mdi-plus</v-icon>
                      </v-btn>
                    </td>
                    <td class="text-center">
                      <v-btn icon size="small" color="error" variant="text" :disabled="envoi" @click="supprimerLigne(ligne)">
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </td>
                  </tr>
                  <tr v-if="lignes.length === 0">
                    <td colspan="3" class="text-center pa-6 text-grey">Scannez un code-barres pour commencer l'inventaire</td>
                  </tr>
                </tbody>
              </v-table>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-btn variant="text" color="error" :disabled="envoi || lignes.length === 0" @click="confirmerVidage = true">
            Vider
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn variant="text" :disabled="envoi" @click="fermer">Fermer</v-btn>
          <v-btn color="primary" :loading="envoi" :disabled="!estValide" @click="validerInventaire">
            <v-icon start>mdi-check</v-icon>
            Valider l'inventaire
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="confirmerVidage" max-width="400">
      <v-card title="Vider l'inventaire ?" text="Tous les articles scannés seront supprimés.">
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="confirmerVidage = false">Annuler</v-btn>
          <v-btn color="error" @click="vider">Vider</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="4000" location="top">
      {{ snackbarMessage }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import axios from 'axios'
import store from '@/store'
import LecteurCodeBarres from '@/components/LecteurCodeBarresQr.vue'
import { chargerEtablissements, groupe } from '@/outils/etablissements'

// Adresses du backend (à adapter si besoin)
const API_INVENTAIRE = 'https://my.edisac.com/api/inventaire' // reçoit l'inventaire validé
const API_ARTICLES = 'https://my.edisac.com/goapi/articlesdeep' // vérifie qu'un code-barres existe

// Un même code vu à moins de DELAI_REPETITION ms d'intervalle n'est compté qu'une fois
// (le lecteur relit le code plusieurs fois par seconde tant qu'il est devant la caméra).
// Pour compter deux pièces identiques, il faut retirer le code de la caméra puis le représenter.
const DELAI_REPETITION = 900

const CLE_STOCKAGE = 'inventaire_en_cours'

// Établissements ouverts dans Cegid (GET /api/etablissements) : dépôts puis boutiques
chargerEtablissements()
const DEPOTS = computed(() => groupe('depot'))
const BOUTIQUES = computed(() => ['france', 'belgique', 'longchamp', 'etrier'].flatMap(groupe))

const dialog = ref(false)
const scanActif = ref(true)
const envoi = ref(false)
const confirmerVidage = ref(false)
const saisie = ref('')
const etablissement = ref('')
const lignes = ref([])
const dernier = ref(null)
const dernierCode = ref('')

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
const afficher = (message, color = 'success') => {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}

const createur = computed(() => store.state.user?.username || '')
const itemsEtablissement = computed(() => {
  const liste = [...DEPOTS.value, ...BOUTIQUES.value]
  const courant = store.state.etablissement
  if (courant && !liste.includes(courant)) liste.unshift(courant)
  return liste
})

const nbArticles = computed(() => lignes.value.length)
const totalQte = computed(() => lignes.value.reduce((total, l) => total + (Number(l.qte) || 0), 0))
const estValide = computed(
  () =>
    !!etablissement.value &&
    !!createur.value &&
    lignes.value.length > 0 &&
    lignes.value.every(l => Number.isInteger(l.qte) && l.qte > 0)
)

// ----------------------------------------------------- Brouillon sauvegardé ---
// L'inventaire en cours survit à un rechargement de la page de la tablette.
function chargerBrouillon() {
  try {
    const brut = localStorage.getItem(CLE_STOCKAGE)
    if (!brut) return
    const brouillon = JSON.parse(brut)
    if (Array.isArray(brouillon.lignes)) lignes.value = brouillon.lignes
    if (brouillon.etablissement) etablissement.value = brouillon.etablissement
  } catch {
    /* stockage indisponible : on démarre sans brouillon */
  }
}
function sauverBrouillon() {
  try {
    if (lignes.value.length === 0) localStorage.removeItem(CLE_STOCKAGE)
    else localStorage.setItem(CLE_STOCKAGE, JSON.stringify({ etablissement: etablissement.value, lignes: lignes.value }))
  } catch {
    /* ignoré */
  }
}
chargerBrouillon()
watch([lignes, etablissement], sauverBrouillon, { deep: true })

// --------------------------------------------------------------- Retour sonore ---
let audio = null
function bip(ok) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)()
    if (audio.state === 'suspended') audio.resume()
    const oscillateur = audio.createOscillator()
    const gain = audio.createGain()
    oscillateur.frequency.value = ok ? 1000 : 220
    gain.gain.value = 0.15
    oscillateur.connect(gain)
    gain.connect(audio.destination)
    oscillateur.start()
    oscillateur.stop(audio.currentTime + (ok ? 0.08 : 0.3))
  } catch {
    /* pas de son disponible */
  }
  navigator.vibrate?.(ok ? 30 : [80, 40, 80])
}

// ----------------------------------------------------- Recherche du code-barres ---
let indexLocal = new Map() // code (Y2 ou EAN13) -> article déjà chargé dans la liste
const cache = new Map() // code -> infos article, ou null si le code n'existe pas
const dernierVu = new Map() // code -> date de la dernière lecture

function construireIndexLocal() {
  const index = new Map()
  const articles = store.state.articles || {}
  for (const marque in articles)
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme])
        for (const cab in articles[marque][theme][reference]) {
          const a = articles[marque][theme][reference][cab]
          if (a.codebarre) index.set(String(a.codebarre), a)
          if (a.ean13_y2) index.set(String(a.ean13_y2), a)
        }
  return index
}

// Cherche le code dans la réponse du backend (articles rangés par marque > thème > référence > code-barres)
function chercherDansReponse(articles, code) {
  for (const marque in articles || {})
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme])
        for (const cab in articles[marque][theme][reference]) {
          const a = articles[marque][theme][reference][cab]
          if (String(a.codebarre) === code || String(a.ean13_y2) === code) return a
        }
  return null
}

const versInfos = (a) => ({
  codeBarre: String(a.codebarre),
  ean13: a.ean13_y2 ? String(a.ean13_y2) : '',
  reference: a.reference_y2 || '',
  designation: a.designation || a.libelle || '',
  couleur: a.couleur || '',
  taille: a.taille || ''
})

// Renvoie les infos de l'article, null si le code n'existe pas, undefined en cas d'erreur réseau
async function trouverArticle(code) {
  if (cache.has(code)) return cache.get(code)

  let article = indexLocal.get(code)
  if (!article) {
    try {
      const { data } = await axios.get(API_ARTICLES, {
        params: { reference: code },
        headers: { Authorization: `Bearer ${store.state.user?.token}` }
      })
      article = chercherDansReponse(data?.articles, code)
    } catch (error) {
      console.error('articlesdeep :', error.response?.status, error.message)
      return undefined // pas mis en cache : on pourra réessayer
    }
  }

  const infos = article ? versInfos(article) : null
  cache.set(code, infos)
  return infos
}

// ------------------------------------------------------------------- Scan ---
function signaler(message, ok, code = '') {
  dernier.value = { message, ok }
  dernierCode.value = code
  bip(ok)
}

function ajouter(infos) {
  const existante = lignes.value.find(l => l.codeBarre === infos.codeBarre)
  if (existante) {
    existante.qte++
    signaler(`${infos.designation} — quantité : ${existante.qte}`, true, infos.codeBarre)
  } else {
    lignes.value.unshift({ ...infos, qte: 1 })
    signaler(`${infos.designation} — ajouté`, true, infos.codeBarre)
  }
}

async function enregistrer(code) {
  const infos = await trouverArticle(code)
  if (infos === undefined) return signaler(`Erreur réseau pour le code ${code}`, false)
  if (infos === null) return signaler(`Code ${code} inconnu : non ajouté`, false)
  ajouter(infos)
}

// Lecture par la caméra
async function onScan(texte) {
  const code = String(texte ?? '').trim()
  if (!code) return
  const maintenant = Date.now()
  const precedent = dernierVu.get(code) ?? 0
  dernierVu.set(code, maintenant) // mis à jour à chaque lecture : tant que le code reste devant la caméra, un seul comptage
  if (maintenant - precedent < DELAI_REPETITION) return
  await enregistrer(code)
}

// Saisie manuelle (code abîmé) ou lecteur externe : pas de délai anti-répétition
async function ajouterSaisie() {
  const code = saisie.value.trim()
  if (!code) return
  saisie.value = ''
  await enregistrer(code)
}

const supprimerLigne = (ligne) => {
  lignes.value = lignes.value.filter(l => l.codeBarre !== ligne.codeBarre)
}

function vider() {
  lignes.value = []
  dernier.value = null
  dernierCode.value = ''
  confirmerVidage.value = false
}

function ouvrir() {
  etablissement.value = etablissement.value || store.state.etablissement || DEPOTS.value[0]
  indexLocal = construireIndexLocal()
  scanActif.value = true
  dernier.value = null
  dialog.value = true
  bip(true) // le clic d'ouverture autorise le son sur iPad
}

function fermer() {
  dialog.value = false // l'inventaire en cours est conservé
}

// ------------------------------------------------------------ Validation ---
async function validerInventaire() {
  if (!estValide.value || envoi.value) return
  envoi.value = true

  // JSON envoyé au backend
  const inventaire = {
    etablissement: etablissement.value,
    createur: createur.value,
    date: new Date().toISOString(),
    lignes: lignes.value.map(l => ({
      codeBarre: l.codeBarre,
      ean13: l.ean13,
      reference: l.reference,
      designation: l.designation,
      couleur: l.couleur,
      taille: l.taille,
      qte: l.qte
    })),
    nbArticles: nbArticles.value,
    totalQte: totalQte.value
  }

  try {
    await axios.post(API_INVENTAIRE, inventaire, {
      headers: { Authorization: `Bearer ${store.state.user?.token}` }
    })
    afficher(`Inventaire envoyé : ${inventaire.nbArticles} articles, ${inventaire.totalQte} pièces`)
    vider()
    dialog.value = false
  } catch (error) {
    console.error('inventaire :', error.response?.status, error.message)
    afficher("Erreur : l'inventaire n'a pas été envoyé (il est conservé)", 'error')
  } finally {
    envoi.value = false
  }
}
</script>

<style scoped>
.zone-camera {
  display: flex;
  justify-content: center;
  background: #222;
  border-radius: 8px;
  min-height: 200px;
  overflow: hidden;
}
.pause {
  color: #bbb;
  align-self: center;
}
.qte {
  width: 56px;
  margin: 0 6px;
  text-align: center;
  font-size: 1.1rem;
  border: 1px solid #bbb;
  border-radius: 4px;
  padding: 4px 0;
}
.ligne-recente {
  background-color: #e8f5e9;
}
</style>
