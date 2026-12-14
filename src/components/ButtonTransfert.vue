<template>
  <div>
    <v-btn
      density="compact"
      color="teal"
      title="Créer un bon de transfert"
      :disabled="!hasData"
      @click="ouvrir"
    >
      <v-icon icon="mdi-truck-delivery-outline"></v-icon>
    </v-btn>

    <v-dialog v-model="dialog" max-width="900px" persistent>
      <v-card>
        <v-toolbar height="auto" flat class="pa-2">
          <v-toolbar-title class="w-100">
            <v-row align="center" no-gutters>
              <v-col cols="auto">
                <v-avatar color="primary" size="32" class="mr-3">
                  <v-icon dark size="18">mdi-store</v-icon>
                </v-avatar>
              </v-col>
              <v-col>
                <div class="text-subtitle-1 font-weight-bold">Bon de Transfert d'Articles</div>
              </v-col>
              <v-col cols="auto">
                <v-btn icon dark :disabled="envoi" @click="fermer">
                  <v-icon>mdi-close</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </v-toolbar-title>
        </v-toolbar>

        <v-card-text class="pa-4">
          <!-- Informations d'en-tête -->
          <v-row>
            <v-col cols="12" md="4">
              <v-select
                v-model="origine"
                :items="itemsOrigine"
                label="Origine *"
                variant="outlined"
                density="compact"
                :disabled="envoi"
              ></v-select>
            </v-col>
            <v-col cols="12" md="4">
              <v-select
                v-model="destinataire"
                :items="itemsDestinataire"
                label="Destinataire *"
                :rules="[v => !!v || 'Champ requis']"
                variant="outlined"
                density="compact"
                :disabled="envoi"
              ></v-select>
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field
                :model-value="createur"
                label="Utilisateur"
                readonly
                variant="outlined"
                density="compact"
              ></v-text-field>
            </v-col>
          </v-row>

          <v-divider class="my-4"></v-divider>

          <div class="d-flex align-center mb-2">
            <span class="text-h6">Articles</span>
            <v-chip class="ml-3" size="small">{{ lignes.length }} en stock à {{ origine }}</v-chip>
          </div>

          <v-table class="border rounded" height="350px" fixed-header>
            <thead>
              <tr>
                <th>Article</th>
                <th class="text-center">Stock</th>
                <th class="text-center">Prix TTC</th>
                <th class="text-center">Qté</th>
                <th class="text-center">Total</th>
                <th class="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(ligne, index) in lignes" :key="ligne.codeBarre">
                <td>
                  <v-chip density="compact" variant="outlined">{{ ligne.designation }}</v-chip>
                </td>
                <td class="text-center">{{ ligne.stock }}</td>
                <td class="text-center">{{ formatPrix(ligne.prixTTC) }}</td>
                <td class="text-center">
                  <v-chip
                    density="compact"
                    variant="outlined"
                    :color="qteValide(ligne) ? undefined : 'error'"
                  >
                    <input
                      size="2"
                      type="number"
                      v-model.number="ligne.qte"
                      min="1"
                      :max="ligne.stock"
                      step="1"
                      :disabled="envoi"
                    />
                  </v-chip>
                </td>
                <td class="text-right font-weight-bold">{{ formatPrix(totalLigne(ligne)) }}</td>
                <td class="text-center">
                  <v-btn
                    icon
                    size="small"
                    color="error"
                    variant="text"
                    :disabled="envoi"
                    @click="supprimerLigne(index)"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </td>
              </tr>
              <tr v-if="lignes.length === 0">
                <td colspan="6" class="text-center pa-4 text-grey">
                  Aucun article en stock à {{ origine }} parmi les articles affichés
                </td>
              </tr>
            </tbody>
          </v-table>

          <v-divider class="my-4"></v-divider>

          <v-row class="mt-2">
            <v-col cols="12" md="6"></v-col>
            <v-col cols="12" md="6">
              <v-card variant="outlined" class="pa-3">
                <v-row>
                  <v-col cols="6">
                    <div class="text-subtitle-2 text-grey">Total Qté</div>
                    <div class="text-h6">{{ totalQte }}</div>
                  </v-col>
                  <v-col cols="6" class="text-center">
                    <div class="text-subtitle-2 text-grey">Total TTC</div>
                    <div class="text-h6 text-primary">{{ formatPrix(totalTTC) }}</div>
                  </v-col>
                </v-row>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-btn variant="text" :disabled="envoi" @click="fermer">Annuler</v-btn>
          <v-spacer></v-spacer>
          <v-btn color="primary" :loading="envoi" :disabled="!estValide" @click="validerTransfert">
            <v-icon left>mdi-check</v-icon>
            Valider le transfert
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" :timeout="snackbarTimeout" location="top">
      {{ snackbarMessage }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import axios from 'axios'
import store from '@/store'
import { nouvelIdOperation } from '@/outils/transfert'
import { chargerEtablissements, groupe } from '@/outils/etablissements'

// Adresse du backend qui reçoit le bon de transfert (à adapter si besoin)
const API_TRANSFERT = 'https://my.edisac.com/api/transfert'

// Établissements proposés : établissements ouverts dans Cegid (GET /api/etablissements)
chargerEtablissements()
const DEPOTS = computed(() => groupe('depot'))
const BOUTIQUES = computed(() => ['france', 'belgique', 'longchamp', 'etrier'].flatMap(groupe))

const dialog = ref(false)
const envoi = ref(false)
const origine = ref('')
const destinataire = ref('')
const lignes = ref([])

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
const snackbarTimeout = ref(4000)
const afficher = (message, color = 'success', timeout = 4000) => {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbarTimeout.value = timeout
  snackbar.value = true
}

const createur = computed(() => store.state.user?.username || '')

const hasData = computed(() => !!store.state.articles && Object.keys(store.state.articles).length > 0)

// Liste des établissements (l'établissement courant est toujours proposé)
const tousEtablissements = computed(() => {
  const liste = [...DEPOTS.value, ...BOUTIQUES.value]
  const courant = store.state.etablissement
  if (courant && !liste.includes(courant)) liste.unshift(courant)
  return liste
})
const itemsOrigine = computed(() => tousEtablissements.value.map(e => ({ title: e, value: e })))
const itemsDestinataire = computed(() => [
  { type: 'subheader', title: 'Dépôts' },
  ...DEPOTS.value.filter(e => e !== origine.value).map(e => ({ title: e, value: e })),
  { type: 'subheader', title: 'Boutiques' },
  ...BOUTIQUES.value.filter(e => e !== origine.value).map(e => ({ title: e, value: e }))
])

// Tous les articles actuellement affichés (après filtrage) : store.state.articles est filtré en place
function listerArticles() {
  const liste = []
  const articles = store.state.articles || {}
  for (const marque in articles)
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme])
        for (const cab in articles[marque][theme][reference]) liste.push(articles[marque][theme][reference][cab])
  return liste
}

// Lignes du bon : articles affichés qui ont du stock dans l'établissement d'origine
function construireLignes() {
  lignes.value = listerArticles()
    .map(a => ({ article: a, stock: Math.floor(Number(a.stock?.[origine.value]) || 0) }))
    .filter(({ stock }) => stock > 0)
    .map(({ article: a, stock }) => ({
      designation: `${a.designation} - ${a.reference_y2} - ${a.couleur}${a.taille ? ' - ' + a.taille : ''} - ${a.codebarre}`,
      reference: a.reference_y2,
      couleur: a.couleur,
      taille: a.taille,
      codeBarre: a.codebarre,
      prixTTC: parseFloat(a.vte_euro) || 0,
      stock,
      article: a, // article complet, envoyé tel quel dans le JSON
      qte: stock // par défaut, tout le stock de l'établissement d'origine
    }))
}

function ouvrir() {
  origine.value = store.state.etablissement || DEPOTS.value[0]
  destinataire.value = ''
  construireLignes()
  dialog.value = true
}

// Quand l'origine change, les lignes sont recalculées avec le stock de la nouvelle origine
watch(origine, () => {
  if (dialog.value) {
    construireLignes()
    if (destinataire.value === origine.value) destinataire.value = ''
  }
})

const supprimerLigne = (index) => lignes.value.splice(index, 1)

const formatPrix = (valeur) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(Number(valeur) || 0)

const totalLigne = (ligne) => (Number(ligne.prixTTC) || 0) * (Number(ligne.qte) || 0)
const qteValide = (ligne) => Number.isInteger(ligne.qte) && ligne.qte > 0 && ligne.qte <= ligne.stock
const totalQte = computed(() => lignes.value.reduce((total, l) => total + (Number(l.qte) || 0), 0))
const totalTTC = computed(() => lignes.value.reduce((total, l) => total + totalLigne(l), 0))

const estValide = computed(
  () =>
    !!origine.value &&
    !!destinataire.value &&
    origine.value !== destinataire.value &&
    !!createur.value &&
    lignes.value.length > 0 &&
    lignes.value.every(qteValide)
)

// Identifiant d'opération Cegid du bon en cours : gardé tant que le bon n'est pas créé,
// pour qu'un nouvel essai après une erreur réseau ne crée pas un second transfert
let essai = null   // { cle, operationUid } du dernier bon refusé

async function validerTransfert() {
  if (!estValide.value || envoi.value) return
  envoi.value = true
  const cle = JSON.stringify([origine.value, destinataire.value, lignes.value.map(l => [l.codeBarre, l.qte])])
  const operationUid = essai?.cle === cle ? essai.operationUid : nouvelIdOperation()

  // JSON envoyé au backend (même structure que le bon de Transfert.vue)
  const bon = {
    operationUid,
    originStore: origine.value,
    recipientStore: destinataire.value,
    creator: createur.value,
    date: new Date().toISOString(),
    lines: lignes.value.map(l => ({
      description: l.designation,
      reference: l.reference,
      color: l.couleur,
      size: l.taille,
      barcode: l.codeBarre,
      unitPriceInclTax: l.prixTTC,
      quantity: l.qte,
      originStock: l.stock,
      lineTotal: totalLigne(l),
      // Toutes les informations de l'article (copie simple, sans proxy Vue)
      article: JSON.parse(JSON.stringify(l.article))
    })),
    totalQuantity: totalQte.value,
    totalInclTax: totalTTC.value
  }

  try {
    // Le backend renvoie le PDF du transfert (blob) ; en cas d'erreur, un JSON { message }
    const res = await axios.post(API_TRANSFERT, { ...bon,mode : 'soap' }, {
      headers: { Authorization: `Bearer ${store.state.user?.token}` },
      responseType: 'blob'
    })

    const numero = res.headers?.['x-transfert-numero'] || ''
    essai = null
    telechargerPdf(res, numero)
    afficher(
      `Transfert ${numero} envoyé : ${bon.totalQuantity} articles de ${bon.originStore} vers ${bon.recipientStore}`
    )
    dialog.value = false
  } catch (error) {
    const statut = error.response?.status
    const reponse = await lireErreur(error)
    console.error('transfert :', statut, reponse.message)

    if (reponse.created === true) {
      // Le transfert existe côté serveur (Cegid ou fichier DTR) : ne PAS renvoyer le bon
      // (cela créerait un second transfert). On ferme la fenêtre et on prévient.
      essai = null
      dialog.value = false
      afficher(
        `Transfert ${reponse.numero || ''} créé, mais : ${reponse.message || 'erreur'}. Ne pas renvoyer, contacter l'administrateur`,
        'warning',
        10000
      )
    } else {
      essai = { cle, operationUid }   // rien de créé : un nouvel essai identique garde le même identifiant
      afficher(reponse.message || "Erreur : le transfert n'a pas été envoyé", 'error')
    }
  } finally {
    envoi.value = false
  }
}

// Nom proposé par le serveur (Content-Disposition), sinon nom construit avec le numéro du transfert
function nomFichier(res, numero) {
  const entete = res.headers?.['content-disposition'] || ''
  const m = /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i.exec(entete)
  const nom = m && decodeURIComponent(m[1] || m[2])
  return nom || `Transfert_${numero || new Date().toISOString().slice(0, 10)}.pdf`
}

// Téléchargement direct (sans affichage) : lien temporaire cliqué par programme
function telechargerPdf(res, numero) {
  const url = URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
  const lien = document.createElement('a')
  lien.href = url
  lien.download = nomFichier(res, numero)
  document.body.appendChild(lien)
  lien.click()
  lien.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

// Avec responseType 'blob', le corps d'une erreur est aussi un blob : on le relit en JSON
async function lireErreur(error) {
  const data = error.response?.data
  if (data instanceof Blob) {
    try {
      return JSON.parse(await data.text())
    } catch {
      /* corps non JSON : message par défaut ci-dessous */
    }
  }
  return { message: error.message }
}

function fermer() {
  dialog.value = false
}
</script>

<style scoped>
.v-table {
  font-size: 0.85rem;
}

.v-table th {
  background-color: #f5f5f5;
  font-weight: 600;
}
</style>
