<template>
  <v-dialog v-model="dialogVisible" max-width="900px" persistent>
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
                    <div class="text-subtitle-1 font-weight-bold">
                        Bon de Transfert d'Articles
                    </div>
                </v-col>
                <v-col cols="auto">
                    <v-btn icon dark @click="closeDialog">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </v-col>
                </v-row>
            </v-toolbar-title>
        </v-toolbar>

      <v-card-text class="pa-4">
        <!-- Informations d'en-tête -->
        <v-row>
          <v-col cols="12" md="3">
            <v-select
              v-model="store.state.transfert.etablissementOrigine"
              :items="itemsEtablissements"
              item-title="nom"
              item-value="id"
              label="Origine *"
              variant="outlined"
              density="compact"
              hide-details="auto"
            ></v-select>
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="store.state.transfert.etablissementDestinataire"
              :items="itemsEtablissements"
              item-title="nom"
              item-value="id"
              label="Destinataire *"
              variant="outlined"
              density="compact"
              hide-details="auto"
              :error-messages="memeEtablissement ? ['Doit être différent de l\'origine'] : []"
            ></v-select>
          </v-col>
          <v-col cols="12" md="3">
            <!-- Lecture seule : ne modifie plus l'utilisateur connecté du store -->
            <v-text-field
              v-model="store.state.transfert.createur"
              label="Utilisateur *"
              readonly
              variant="outlined"
              density="compact"
              hide-details
            ></v-text-field>
          </v-col>
        </v-row>

        <v-divider class="my-4"></v-divider>

        <!-- Lignes du transfert -->
        <div class="d-flex align-center mb-2">
          <span class="text-h6">Articles</span>
        </div>

        <v-table class="border rounded">
          <thead style="height:10px">
            <tr>
              <th >Article</th>
              <th class="text-center">Prix TTC</th>
              <th class="text-center">Qté</th>
              <th class="text-center">Total</th>
              <th class="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(ligne, index) in store.state.transfert.lignes" :key="ligne.codeBarre || index">
              <td>
                <v-chip
                  density="compact"
                  variant="outlined"
                >{{ ligne.designation }}</v-chip>
              </td>

              <td class="text-center">
                <v-chip density="compact" variant="outlined">
                    <input size="5" type="number" min="0" v-model.number="ligne.prixTTC" step="0.01">
                </v-chip>
              </td>
              <td class="text-center">
                <v-chip density="compact" variant="outlined">
                    <input
                      size="3"
                      type="number"
                      min="1"
                      step="1"
                      :max="stockOrigine ?? undefined"
                      v-model.number="ligne.qte"
                      @change="corrigerQte(ligne)"
                    >
                </v-chip>
                <div v-if="stockOrigine !== null" class="text-caption text-grey">stock : {{ stockOrigine }}</div>
              </td>
              <td class="text-right font-weight-bold">
                {{ formatPrix(totalLigne(ligne)) }}
              </td>
              <td class="text-center">
                <v-btn
                  icon
                  size="small"
                  color="error"
                  variant="text"
                  @click="supprimerLigne(index)"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </td>
            </tr>
            <tr v-if="store.state.transfert.lignes.length === 0">
              <td colspan="5" class="text-center pa-4 text-grey">
                Aucun article ajouté
              </td>
            </tr>
          </tbody>
        </v-table>

        <v-divider class="my-4"></v-divider>

        <!-- Pied de page -->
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

      <!-- Actions du dialogue -->
      <v-card-actions class="pa-4">
        <v-btn variant="text" @click="closeDialog">Annuler</v-btn>
        <v-spacer></v-spacer>
        <v-btn color="primary" @click="validerTransfert" :disabled="!estValide">
          <v-icon start>mdi-check</v-icon>
          Valider le transfert
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed, watch } from 'vue'
import store from '@/store'

// Props
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  article: {
    type: Object
  },
  etablissements: {
    type: Array,
    default: () => []
  },
  // Établissement d'origine proposé par défaut
  stockEtabOrigine: {
    type: String
  }
})

// Événements
const emit = defineEmits(['update:modelValue', 'validate'])

// Référence du dialogue
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// Accepte une liste de codes (['DK03', ...]) ou d'objets ({ id, nom })
const itemsEtablissements = computed(() =>
  (props.etablissements || []).map(e =>
    typeof e === 'object' && e !== null ? { id: e.id, nom: e.nom ?? e.id } : { id: e, nom: e }
  )
)

// Données du transfert : (ré)initialisées à chaque ouverture du dialogue et si l'article change
function nouvelleLigne(a) {
  return {
    designation: `${a.designation} - ${a.reference_y2} - ${a.couleur}${a.taille ? ' - ' + a.taille : ''} - ${a.codebarre}`,
    reference: a.reference_y2,
    couleur: a.couleur,
    taille: a.taille,
    codeBarre: a.codebarre,
    prixTTC: a.vte_euro,
    qte: 1,
    totalLigne: a.vte_euro
  }
}

function initialiserTransfert() {
  const a = props.article
  store.state.transfert = {
    etablissementOrigine: props.stockEtabOrigine || null,
    etablissementDestinataire: store.state.etablissement || null,
    createur: store.state.user?.username || '',
    lignes: a ? [nouvelleLigne(a)] : []
  }
}

watch(
  () => [props.modelValue, props.article?.codebarre],
  ([ouvert]) => {
    if (ouvert) initialiserTransfert()
  },
  { immediate: true }
)

// Fonctions
const supprimerLigne = (index) => {
  store.state.transfert.lignes.splice(index, 1)
}

const arrondir = (x) => Math.round((Number(x) || 0) * 100) / 100
const totalLigne = (ligne) => arrondir((Number(ligne.prixTTC) || 0) * (Number(ligne.qte) || 0))

// Stock de l'article dans l'établissement d'origine (null si inconnu)
const stockOrigine = computed(() => {
  const stock = props.article?.stock?.[store.state.transfert.etablissementOrigine]
  const n = Number(stock)
  return stock === undefined || stock === null || Number.isNaN(n) ? null : n
})

// Quantité : entier, au moins 1, au plus le stock de l'origine (si connu)
const corrigerQte = (ligne) => {
  let q = Math.floor(Number(ligne.qte))
  if (!Number.isFinite(q) || q < 1) q = 1
  if (stockOrigine.value !== null && stockOrigine.value >= 1 && q > stockOrigine.value) q = stockOrigine.value
  ligne.qte = q
}

const formatPrix = (valeur) => {
  if (valeur === undefined || valeur === null) return '0,00 €'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(valeur)
}

// Totaux
const totalQte = computed(() =>
  store.state.transfert.lignes.reduce((acc, ligne) => acc + (Number(ligne.qte) || 0), 0)
)

const totalTTC = computed(() =>
  arrondir(store.state.transfert.lignes.reduce((acc, ligne) => acc + totalLigne(ligne), 0))
)

// Validation
const memeEtablissement = computed(
  () =>
    !!store.state.transfert.etablissementOrigine &&
    store.state.transfert.etablissementOrigine === store.state.transfert.etablissementDestinataire
)

const estValide = computed(() => {
  const t = store.state.transfert
  return !!(
    t.etablissementOrigine &&
    t.etablissementDestinataire &&
    !memeEtablissement.value &&
    t.createur &&
    t.lignes.length > 0 &&
    t.lignes.every(
      l =>
        l.designation &&
        Number.isInteger(l.qte) &&
        l.qte > 0 &&
        (stockOrigine.value === null || l.qte <= stockOrigine.value)
    )
  )
})

const validerTransfert = () => {
  if (!estValide.value) return
  const t = store.state.transfert
  // Copie indépendante du store : le parent reçoit des données figées, avec les totaux à jour
  emit('validate', {
    etablissementOrigine: t.etablissementOrigine,
    etablissementDestinataire: t.etablissementDestinataire,
    createur: t.createur,
    lignes: t.lignes.map(l => ({ ...l, totalLigne: totalLigne(l) }))
  })
  closeDialog()
}

// La réinitialisation se fait à l'ouverture (watch ci-dessus) : rien à remettre à zéro ici
const closeDialog = () => {
  dialogVisible.value = false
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

:deep(.v-field--variant-outlined .v-field__input) {
  padding-top: 4px;
  padding-bottom: 4px;
}
</style>
