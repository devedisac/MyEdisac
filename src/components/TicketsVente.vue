<template>
  <v-container fluid class="pa-3" style="max-width: 1400px">
    <v-toolbar density="compact" color="teal" class="rounded mb-3">
      <v-toolbar-title>Tickets de vente Reflex</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-chip v-if="config.environnement" class="mr-2" variant="elevated" :color="config.environnement === 'PROD' ? 'red' : 'amber'">
        Cegid {{ config.environnement }}
      </v-chip>
      <v-chip class="mr-2" variant="elevated" color="white">{{ totalQte }} pièces · {{ euros(total) }}</v-chip>
    </v-toolbar>

    <v-row>
      <!-- Colonne gauche : établissement, client, scan -->
      <v-col cols="12" md="5">
        <v-select
          v-model="etablissement"
          :items="config.etablissements"
          label="Établissement *"
          variant="outlined"
          density="compact"
          hide-details
          class="mb-3"
          :disabled="envoi || lignes.length > 0"
          :hint="lignes.length > 0 ? 'Videz le ticket pour changer d\'établissement (les prix en dépendent)' : ''"
        ></v-select>

        <!-- Client -->
        <v-card variant="outlined" class="mb-3 pa-3">
          <div v-if="client" class="d-flex align-center">
            <v-icon class="mr-2" color="teal">mdi-account-check</v-icon>
            <div class="flex-grow-1">
              <div class="font-weight-medium">{{ client.LastName }} {{ client.FirstName }}</div>
              <div class="text-caption text-grey">
                {{ client.CustomerId }}<span v-if="client.City"> · {{ client.ZipCode }} {{ client.City }}</span>
                <span v-if="client.FirstEmail"> · {{ client.FirstEmail }}</span>
              </div>
            </div>
            <v-btn size="small" variant="text" :disabled="envoi" @click="client = null">Changer</v-btn>
          </div>
          <v-text-field
            v-else
            v-model="rechercheClient"
            label="Client * (code, nom, e-mail, téléphone)"
            density="compact"
            variant="outlined"
            hide-details
            :loading="rechercheEnCours"
            append-inner-icon="mdi-magnify"
            @click:append-inner="chercherClient"
            @keyup.enter="chercherClient"
          ></v-text-field>

          <!-- Taxation : pays (par défaut celui du client) et régime normal / exonéré -->
          <div class="d-flex align-center ga-3 mt-3">
            <v-autocomplete
              v-model="pays"
              :items="itemsPays"
              item-title="title"
              item-value="value"
              label="Pays de taxation *"
              density="compact"
              variant="outlined"
              hide-details
              :disabled="envoi"
            ></v-autocomplete>
            <v-checkbox
              v-model="exonere"
              label="Exonéré"
              density="compact"
              hide-details
              :disabled="envoi || !tauxPays"
              style="flex: 0 0 auto"
            ></v-checkbox>
          </div>
          <div class="text-caption text-grey mt-1">
            Régime {{ regime || '—' }}<span v-if="tauxApplique"> · TVA {{ tauxApplique }} %</span>
            <span v-if="infoPays && !tauxPays" class="text-deep-orange"> · hors UE : exonération obligatoire</span>
            <span v-if="configChargee && !itemsPays.length" class="text-error"> · liste des pays indisponible : l'API n'est pas à jour</span>
          </div>
        </v-card>

        <div class="zone-camera">
          <LecteurCodeBarres v-if="scanActif && !envoi" continu @decode="onScan" />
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
            label="Saisir un article"
            density="compact"
            variant="outlined"
            hide-details
            inputmode="numeric"
            style="max-width: 220px"
            append-inner-icon="mdi-plus"
            :disabled="!etablissement"
            @click:append-inner="ajouterSaisie"
            @keyup.enter="ajouterSaisie"
          ></v-text-field>
        </div>

        <!-- Articles sans code-barres physique (régularisation, remboursement) -->
        <div class="d-flex flex-wrap ga-2 mt-3">
          <v-btn
            v-for="a in ARTICLES_SPECIAUX"
            :key="a.codeBarre"
            size="small"
            variant="tonal"
            :color="a.qte < 0 ? 'deep-orange' : 'indigo'"
            :prepend-icon="a.icone"
            :disabled="envoi || !etablissement"
            @click="ajouterSpecial(a)"
          >
            {{ a.designation }}
          </v-btn>
        </div>

        <v-alert v-if="dernier" class="mt-3" :type="dernier.ok ? 'success' : 'error'" variant="tonal" density="compact">
          {{ dernier.message }}
        </v-alert>
      </v-col>

      <!-- Colonne droite : lignes et paiement -->
      <v-col cols="12" md="7">
        <v-table fixed-header height="50vh" class="border rounded">
          <thead>
            <tr>
              <th>Article</th>
              <th class="text-center" style="width: 200px">Qté</th>
              <th class="text-right" style="width: 130px">Prix unit. TTC</th>
              <th class="text-right" style="width: 90px">Total</th>
              <th style="width: 50px"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ligne in lignes" :key="ligne.codeBarre" :class="{ 'ligne-recente': ligne.codeBarre === dernierCode, 'ligne-negative': ligne.qte < 0 }">
              <td>
                <div class="font-weight-medium">{{ ligne.designation }}</div>
                <div class="text-caption text-grey">
                  {{ ligne.reference }} · {{ ligne.couleur }}<span v-if="ligne.taille"> · {{ ligne.taille }}</span> · {{ ligne.codeBarre }}
                </div>
              </td>
              <td class="text-center">
                <!-- Quantités négatives autorisées (retour) ; 0 est sauté -->
                <v-btn icon size="x-small" variant="tonal" :disabled="envoi" @click="changerQte(ligne, -1)"><v-icon>mdi-minus</v-icon></v-btn>
                <input class="qte" :class="{ invalide: !qteValide(ligne.qte) }" type="number" step="1" inputmode="numeric" v-model.number="ligne.qte" :disabled="envoi" />
                <v-btn icon size="x-small" variant="tonal" :disabled="envoi" @click="changerQte(ligne, 1)"><v-icon>mdi-plus</v-icon></v-btn>
              </td>
              <td class="text-right">
                <input class="prix" type="number" min="0" step="0.01" inputmode="decimal" v-model.number="ligne.prixNet" :disabled="envoi" />
                <div v-if="ligne.prixUnitaire !== ligne.prixNet" class="text-caption text-grey">
                  <s>{{ euros(ligne.prixUnitaire) }}</s>
                </div>
              </td>
              <td class="text-right">{{ euros(ligne.prixNet * ligne.qte) }}</td>
              <td class="text-center">
                <v-btn icon size="small" color="error" variant="text" :disabled="envoi" @click="supprimerLigne(ligne)"><v-icon>mdi-delete</v-icon></v-btn>
              </td>
            </tr>
            <tr v-if="lignes.length === 0">
              <td colspan="5" class="text-center pa-6 text-grey">
                {{ etablissement ? 'Scannez un code-barres pour ajouter un article' : 'Choisissez d\'abord l\'établissement' }}
              </td>
            </tr>
          </tbody>
        </v-table>

        <v-row class="mt-2" dense>
          <v-col cols="12" sm="4">
            <v-autocomplete
              v-model="modePaiement"
              :items="modesPaiement"
              item-title="titre"
              item-value="code"
              :label="total === 0 ? 'Mode de paiement' : 'Mode de paiement *'"
              :loading="chargementModes"
              :hint="etablissement ? '' : 'Choisissez l\'établissement'"
              persistent-hint
              density="compact"
              variant="outlined"
              :disabled="envoi || !etablissement"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field v-model="referenceInterne" label="Référence interne" prefix="ME" counter="33" maxlength="33" hint="ME est ajouté automatiquement" density="compact" variant="outlined" :disabled="envoi" @update:model-value="v => referenceInterne = String(v || '').replace(/^ME/i, '').replace(/[^A-Za-z0-9_-]/g, '')"></v-text-field>
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field v-model="commentaire" label="Commentaire" maxlength="500" density="compact" variant="outlined" :disabled="envoi"></v-text-field>
          </v-col>
        </v-row>

        <div class="d-flex align-center mt-1">
          <v-btn variant="text" color="error" :disabled="envoi || lignes.length === 0" @click="confirmerVidage = true">Vider</v-btn>
          <v-spacer></v-spacer>
          <div class="text-h6 mr-4" :class="{ 'text-deep-orange': total < 0 }">
            {{ total < 0 ? 'À rembourser' : 'Total' }} : {{ euros(total) }}
            <div class="text-caption text-grey text-right">dont TVA {{ euros(tva) }}</div>
          </div>
          <v-btn color="teal" :loading="envoi" :disabled="!estValide" @click="confirmerEnvoi = true">
            <v-icon start>mdi-receipt-text-check</v-icon>
            Créer le ticket
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <!-- Choix de l'article quand la référence Y2 en désigne plusieurs -->
    <v-dialog v-model="dialogArticles" max-width="440" max-height="70vh" scrollable>
      <v-card>
        <div class="d-flex align-center pl-3 pr-1 py-1">
          <div class="text-truncate">
            <span class="text-subtitle-2">{{ articlesTrouves.length }} articles</span>
            <span class="text-caption text-medium-emphasis"> · {{ [articlesTrouves[0]?.reference, articlesTrouves[0]?.designation].filter(Boolean).join(' - ') }}</span>
          </div>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" size="x-small" variant="text" @click="dialogArticles = false"></v-btn>
        </div>
        <v-text-field
          v-if="articlesTrouves.length > 6"
          v-model="rechercheArticle"
          class="mx-3 mb-1 flex-grow-0"
          density="compact"
          variant="outlined"
          placeholder="Filtrer (couleur, taille, code-barres…)"
          prepend-inner-icon="mdi-magnify"
          clearable
          hide-details
        ></v-text-field>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
          <v-list density="compact" class="py-0">
            <v-list-item v-for="a in articlesFiltres" :key="a.codeBarre" class="px-3" min-height="0" @click="choisirArticle(a)">
              <div class="text-body-2">
                {{ [a.codeCouleur, a.couleur].filter(Boolean).join(' - ') || 'Couleur non renseignée' }}<span v-if="a.taille" class="text-medium-emphasis"> · {{ a.taille }}</span>
              </div>
              <div class="text-caption text-medium-emphasis">
                {{ a.codeBarre }}<span v-if="a.ean13 && a.ean13 !== a.codeBarre"> · EAN {{ a.ean13 }}</span>
              </div>
              <template #append>
                <div class="text-right text-body-2 ml-2" style="line-height: 1.2">
                  <v-progress-circular v-if="chargementPrixArticles" indeterminate size="14" width="2"></v-progress-circular>
                  <template v-else-if="prixAffiche(a).courant !== prixAffiche(a).base">
                    <span class="text-caption text-medium-emphasis text-decoration-line-through">{{ euros(prixAffiche(a).base) }}</span>
                    <span class="font-weight-bold text-error ml-1">{{ euros(prixAffiche(a).courant) }}</span>
                    <div v-if="prixAffiche(a).motif" class="text-caption text-error">{{ prixAffiche(a).motif }}</div>
                  </template>
                  <span v-else class="font-weight-bold">{{ euros(prixAffiche(a).base) }}</span>
                  <div v-if="!chargementPrixArticles && prixAffiche(a).source !== 'Cegid'" class="text-caption text-warning">MyEdisac</div>
                </div>
              </template>
            </v-list-item>
            <v-list-item v-if="articlesFiltres.length === 0" class="text-caption">Aucun article ne correspond</v-list-item>
          </v-list>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- Choix du client quand la recherche en trouve plusieurs -->
    <v-dialog v-model="dialogClients" max-width="700" scrollable>
      <v-card :title="`${clientsTrouves.length} clients trouvés`">
        <v-card-text class="pa-0">
          <v-list lines="two">
            <v-list-item
              v-for="c in clientsTrouves"
              :key="c.CustomerId"
              :title="`${c.LastName || ''} ${c.FirstName || ''}`.trim() || c.CustomerId"
              :subtitle="[c.CustomerId, [c.ZipCode, c.City].filter(Boolean).join(' '), c.FirstEmail, c.MobilePhoneNumber, c.UsualStoreCode].filter(Boolean).join(' · ')"
              @click="choisirClient(c)"
            >
              <template #prepend><v-icon>mdi-account</v-icon></template>
            </v-list-item>
          </v-list>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="dialogClients = false">Annuler</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Confirmation avant création (écriture dans Cegid) -->
    <v-dialog v-model="confirmerEnvoi" max-width="480">
      <v-card title="Créer le ticket dans Cegid ?">
        <v-card-text>
          <div><b>{{ etablissement }}</b> · client <b>{{ client?.CustomerId }}</b> ({{ client?.LastName }} {{ client?.FirstName }})</div>
          <div>{{ lignes.length }} articles · {{ totalQte }} pièces · <b>{{ euros(total) }}</b><span v-if="total !== 0"> · paiement {{ modePaiement }}</span></div>
          <div>Taxation : {{ pays }} · régime <b>{{ regime }}</b> · TVA {{ euros(tva) }}</div>
          <v-alert v-if="total < 0" class="mt-3" type="info" variant="tonal" density="compact">
            Total négatif : un remboursement de {{ euros(-total) }} sera enregistré.
          </v-alert>
          <v-alert v-if="config.environnement === 'PROD'" class="mt-3" type="warning" variant="tonal" density="compact">
            Environnement de PRODUCTION : le ticket sera réellement enregistré.
          </v-alert>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="confirmerEnvoi = false">Annuler</v-btn>
          <v-btn color="teal" @click="creerTicket">Créer</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="confirmerVidage" max-width="400">
      <v-card title="Vider le ticket ?" text="Tous les articles scannés seront supprimés.">
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="confirmerVidage = false">Annuler</v-btn>
          <v-btn color="error" @click="vider(); confirmerVidage = false">Vider</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogResultat" max-width="420">
      <v-card v-if="resultat" title="Ticket créé">
        <v-card-text>
          <div class="text-h5 mb-2">{{ resultat.souche }} {{ resultat.numero }}</div>
          <div>{{ resultat.type }} · {{ resultat.date }} · {{ euros(resultat.total) }}</div>
          <div class="text-caption text-grey">Réf. interne {{ resultat.referenceInterne }} · Cegid {{ resultat.environnement }}</div>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="teal" @click="dialogResultat = false">OK</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="6000" location="top">{{ snackbarMessage }}</v-snackbar>

    <v-snackbar v-model="snackbarRejet" color="error" :timeout="-1" location="top" multi-line max-width="700">
      <div class="font-weight-bold mb-1"><v-icon start>mdi-alert-circle</v-icon>Ticket non créé</div>
      <div style="white-space: pre-line">{{ rejet }}</div>
      <div class="text-caption mt-1">Le ticket est conservé : corrigez puis recréez-le.</div>
      <template #actions>
        <v-btn variant="text" @click="snackbarRejet = false">Fermer</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import axios from 'axios'
import store from '@/store'
import LecteurCodeBarres from '@/components/LecteurCodeBarresQr.vue'
import { appelY2 } from '@/outils/cegid'

const API = 'https://my.edisac.com/api/ventes'
const API_ARTICLES = 'https://my.edisac.com/goapi/articlesdeep'
const DELAI_REPETITION = 900 // ms : un code qui reste devant la caméra n'est compté qu'une fois
const CLE_STOCKAGE = 'ticket_vente_en_cours'

// Articles financiers Cegid, ajoutés par bouton (prix à saisir). Le remboursement démarre en quantité -1.
const ARTICLES_SPECIAUX = [
  { codeBarre: '1000001844084', reference: 'REGULCAISSES', designation: 'Régularisation', qte: 1, icone: 'mdi-scale-balance' },
  { codeBarre: '1000003371939', reference: 'REMBCLIENTS', designation: 'Remboursement', qte: -1, icone: 'mdi-cash-refund' }
]

const config = ref({ etablissements: [], modesPaiement: [], environnement: '', type: '' })
const etablissement = ref('')
const client = ref(null)
const rechercheClient = ref('')
const rechercheEnCours = ref(false)
const clientsTrouves = ref([])
const dialogClients = ref(false)
const lignes = ref([])
const modePaiement = ref('')
const referenceInterne = ref('')
const commentaire = ref('')
const scanActif = ref(false) // caméra en pause à l'ouverture : bouton « Reprendre » pour scanner
const saisie = ref('')
const envoi = ref(false)
const confirmerEnvoi = ref(false)
const confirmerVidage = ref(false)
const dialogResultat = ref(false)
const resultat = ref(null)
const dernier = ref(null)
const dernierCode = ref('')
// Identifiant de la demande : un double envoi (réseau lent, double clic) ne crée pas deux tickets
let idDemande = crypto.randomUUID()

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
// Rejet de création du ticket : reste affiché jusqu'à fermeture (motif parfois long)
const rejet = ref('')
const snackbarRejet = ref(false)
const afficher = (message, color = 'success') => { snackbarMessage.value = message; snackbarColor.value = color; snackbar.value = true }

const euros = (v) => (Number(v) || 0).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })
const arrondi = (v) => Math.round((Number(v) || 0) * 100) / 100
// ---------------------------------------------------------------- Taxation ---
// Pays ISO3 → modèle de taxe = ISO2, régime = ISO2 + N (normal) ou X (exonéré). Ex. FRA → FR / FRN.
const pays = ref('FRA')
const exonere = ref(false)
const configChargee = ref(false)
const itemsPays = computed(() => (config.value.pays || []).map(p => ({ value: p.iso3, title: `${p.iso3} - ${p.libelle}` })))
const infoPays = computed(() => (config.value.pays || []).find(p => p.iso3 === pays.value) || null)
const tauxPays = computed(() => infoPays.value?.taux || 0)
const tauxApplique = computed(() => (exonere.value ? 0 : tauxPays.value))
const regime = computed(() => (infoPays.value ? infoPays.value.iso2 + (exonere.value ? 'X' : 'N') : ''))
// Pays hors UE (pas de taux) : seule l'exonération est possible
watch(infoPays, (p) => { if (p && !p.taux) exonere.value = true })
const tva = computed(() => arrondi(lignes.value.reduce((s, l) => {
  const ttc = arrondi(l.prixNet) * (Number(l.qte) || 0)
  return s + (tauxApplique.value ? arrondi(ttc * tauxApplique.value / (100 + tauxApplique.value)) : 0)
}, 0)))

const qteValide = (q) => Number.isInteger(q) && q !== 0 && Math.abs(q) <= 9999
const totalQte = computed(() => lignes.value.reduce((s, l) => s + (Number(l.qte) || 0), 0))
const total = computed(() => arrondi(lignes.value.reduce((s, l) => s + arrondi(l.prixNet) * (Number(l.qte) || 0), 0)))
const estValide = computed(() =>
  !envoi.value && !!etablissement.value && !!client.value && !!infoPays.value && (exonere.value || !!tauxPays.value) &&
  (total.value === 0 || !!String(modePaiement.value || '').trim()) &&
  lignes.value.length > 0 &&
  lignes.value.every(l => qteValide(l.qte) && Number(l.prixNet) >= 0 && l.prixNet !== '')
)

// +1 / -1 en sautant 0 (1 → -1 et -1 → 1)
function changerQte(ligne, sens) {
  const q = (Number(ligne.qte) || 0) + sens
  ligne.qte = q === 0 ? sens : q
}

// ------------------------------------------------- Modes de paiement Cegid ---
// Lus dans Cegid pour l'établissement choisi (payment-methods), utilisables en caisse et en euros
const modesPaiement = ref([])
const chargementModes = ref(false)
async function chargerModesPaiement() {
  modesPaiement.value = []
  if (!etablissement.value) return
  chargementModes.value = true
  try {
    const { data } = await appelY2(`/stores/${etablissement.value}/payment-methods/v1`)
    modesPaiement.value = (Array.isArray(data) ? data : [])
      .filter(m => m.usableAtRegister !== false && (!m.currencyId || m.currencyId === 'EUR'))
      .map(m => ({ code: m.id, titre: `${m.id} - ${m.shortDescription || m.description}` }))
      .sort((a, b) => a.titre.localeCompare(b.titre, 'fr'))
  } catch (error) {
    console.error('payment-methods :', error.response?.status, error.message)
    // Secours : liste configurée dans le .env de l'API (CEGID_MODES_PAIEMENT)
    modesPaiement.value = (config.value.modesPaiement || []).map(m => ({ code: m.code, titre: `${m.code} - ${m.libelle}` }))
    afficher('Modes de paiement Cegid indisponibles', 'warning')
  } finally {
    chargementModes.value = false
  }
  if (modePaiement.value && !modesPaiement.value.some(m => m.code === modePaiement.value)) modePaiement.value = ''
}
watch(etablissement, chargerModesPaiement)

// ------------------------------------------------------------- Configuration ---
onMounted(async () => {
  try {
    const { data } = await axios.get(`${API}/config`)
    config.value = data
    configChargee.value = true
    if (!etablissement.value && data.etablissements?.length === 1) etablissement.value = data.etablissements[0]
  } catch (error) {
    console.error('ventes/config :', error.response?.status, error.message)
    afficher(error.response?.status === 403 ? 'Accès réservé au groupe A' : 'Configuration des ventes indisponible', 'error')
  }
})

// ------------------------------------------------------- Écran toujours vierge ---
// À chaque ouverture, tout repart de zéro (état initial des ref ci-dessus, nouvel idDemande).
// L'ancien brouillon enregistré dans le navigateur par les versions précédentes est effacé.
try { localStorage.removeItem(CLE_STOCKAGE) } catch { /* stockage indisponible */ }

// ------------------------------------------------------------------- Client ---
async function chercherClient() {
  const texte = rechercheClient.value.trim()
  if (texte.length < 3) return afficher('Saisissez au moins 3 caractères', 'warning')
  rechercheEnCours.value = true
  try {
    const { data } = await appelY2('/customers/v1', { searchText: texte })
    const liste = Array.isArray(data) ? data : []
    if (liste.length === 0) afficher(`Aucun client trouvé pour « ${texte} »`, 'warning')
    else if (liste.length === 1) choisirClient(liste[0])
    else { clientsTrouves.value = liste; dialogClients.value = true }
  } catch (error) {
    console.error('customers :', error.response?.status, error.message)
    afficher('Recherche client impossible (Cegid)', 'error')
  } finally {
    rechercheEnCours.value = false
  }
}

function choisirClient(c) {
  client.value = {
    CustomerId: c.CustomerId, LastName: c.LastName, FirstName: c.FirstName,
    City: c.City, ZipCode: c.ZipCode, FirstEmail: c.FirstEmail, CountryCode: c.CountryCode
  }
  // Pays de taxation par défaut : celui du client (FRA si absent ou non géré)
  const codePays = String(c.CountryCode || '').toUpperCase()
  const connu = (config.value.pays || []).find(p => p.iso3 === codePays)
  pays.value = connu ? connu.iso3 : 'FRA'
  exonere.value = connu ? !connu.taux : false
  if (codePays && !connu) afficher(`Pays du client « ${codePays} » non géré : France par défaut`, 'warning')
  dialogClients.value = false
  rechercheClient.value = ''
}

// ------------------------------------------------------------ Son et vibreur ---
let audio = null
function bip(ok) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)()
    if (audio.state === 'suspended') audio.resume()
    const o = audio.createOscillator(), g = audio.createGain()
    o.frequency.value = ok ? 1000 : 220
    g.gain.value = 0.15
    o.connect(g); g.connect(audio.destination)
    o.start(); o.stop(audio.currentTime + (ok ? 0.08 : 0.3))
  } catch { /* pas de son */ }
  navigator.vibrate?.(ok ? 30 : [80, 40, 80])
}
function signaler(message, ok, code = '') { dernier.value = { message, ok }; dernierCode.value = code; bip(ok) }

// ----------------------------------------------------- Article et prix Y2 ---
const cacheArticles = new Map()
// Un code-barres (ou EAN) désigne un seul article ; une référence Y2 peut en désigner plusieurs
// (une ligne par couleur/taille) : on renvoie alors toutes les déclinaisons.
function chercherDansReponse(articles, code) {
  const parCab = [], parReference = [], vus = new Set()
  for (const marque in articles || {})
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme])
        for (const cab in articles[marque][theme][reference]) {
          const a = articles[marque][theme][reference][cab]
          if (!a || vus.has(String(a.codebarre))) continue
          if (String(a.codebarre) === code || String(a.ean13_y2) === code) { vus.add(String(a.codebarre)); parCab.push(a) }
          else if (String(a.reference_y2) === code) { vus.add(String(a.codebarre)); parReference.push(a) }
        }
  return parCab.length ? parCab.slice(0, 1) : parReference
}

// Articles correspondant au code ([] : code inconnu, undefined : erreur réseau)
async function trouverArticles(code) {
  if (cacheArticles.has(code)) return cacheArticles.get(code)
  try {
    const { data } = await axios.get(API_ARTICLES, { params: { reference: code } })
    const liste = chercherDansReponse(data?.articles, code).map(a => ({
      codeBarre: String(a.codebarre), ean13: a.ean13_y2 ? String(a.ean13_y2) : '', reference: a.reference_y2 || '',
      designation: a.designation || '', codeCouleur: a.code_couleur || '', couleur: a.couleur || '', taille: a.taille || '',
      prixBase: Number(a.prix_promo) > 0 ? Number(a.prix_promo) : Number(a.vte_euro) || 0,
      // Prix MyEdisac (secours si Cegid ne répond pas) : base, remisé et motif de remise
      vteBase: Number(a.vte_euro) || 0, vteRemise: Number(a.prix_promo) || 0, motifRemise: a.type_promo || ''
    }))
    cacheArticles.set(code, liste)
    return liste
  } catch (error) {
    console.error('articlesdeep :', error.response?.status, error.message)
    return undefined
  }
}

// Choix de l'article quand une référence Y2 en désigne plusieurs
const articlesTrouves = ref([])
const dialogArticles = ref(false)
const rechercheArticle = ref('')
const articlesFiltres = computed(() => {
  const t = rechercheArticle.value.trim().toLowerCase()
  if (!t) return articlesTrouves.value
  return articlesTrouves.value.filter(a => [a.codeBarre, a.ean13, a.codeCouleur, a.couleur, a.taille].join(' ').toLowerCase().includes(t))
})
// Prix Cegid de toutes les déclinaisons en un appel : base, prix de vente (remisé) et motif (période de promotion)
const prixArticles = ref({})
const chargementPrixArticles = ref(false)
async function chargerPrixArticles(liste) {
  prixArticles.value = {}
  chargementPrixArticles.value = true
  try {
    const jour = new Date().toISOString().slice(0, 10)
    const { data } = await appelY2(`/stores/${etablissement.value}/selling-prices/v1`,
      { taxExcluded: false, date: jour, barcodes: liste.map(a => a.codeBarre) })
    const prix = {}
    for (const p of data?.prices || []) {
      if (!p?.unitPrice) continue
      const base = arrondi(p.unitPrice.base), courant = arrondi(p.unitPrice.current)
      prix[String(p.barcode)] = { base, courant, motif: courant !== base ? (p.periodId || '') : '' }
    }
    prixArticles.value = prix
  } catch (error) {
    console.error('selling-prices (choix article) :', error.response?.status, error.message)
  } finally {
    chargementPrixArticles.value = false
  }
}
// Prix affiché : Cegid s'il est connu, sinon MyEdisac
function prixAffiche(a) {
  const c = prixArticles.value[a.codeBarre]
  if (c) return { ...c, source: 'Cegid' }
  const base = arrondi(a.vteBase)
  const courant = a.vteRemise > 0 ? arrondi(a.vteRemise) : base
  return { base, courant, motif: courant !== base ? a.motifRemise : '', source: 'MyEdisac' }
}
async function choisirArticle(a) {
  dialogArticles.value = false
  await ajouterArticle(a)
}

// Prix de vente TTC de l'établissement dans Cegid (base et prix courant, promotions comprises)
async function prixY2(codeBarre) {
  try {
    const jour = new Date().toISOString().slice(0, 10)
    const { data } = await appelY2(`/stores/${etablissement.value}/selling-prices/v1`, { taxExcluded: false, date: jour, barcodes: [codeBarre] })
    const p = (data?.prices || []).find(x => String(x.barcode) === codeBarre) || data?.prices?.[0]
    if (p?.unitPrice) return { base: arrondi(p.unitPrice.base), courant: arrondi(p.unitPrice.current) }
  } catch (error) {
    console.error('selling-prices :', error.response?.status, error.message)
  }
  return null
}

async function enregistrer(code) {
  if (!etablissement.value) return signaler('Choisissez d\'abord l\'établissement', false)
  const liste = await trouverArticles(code)
  if (liste === undefined) return signaler(`Erreur réseau pour le code ${code}`, false)
  if (liste.length === 0) return signaler(`Code ${code} inconnu : non ajouté`, false)
  if (liste.length > 1) {
    // Référence Y2 avec plusieurs déclinaisons : l'utilisateur choisit la bonne
    articlesTrouves.value = [...liste].sort((x, y) =>
      `${x.couleur} ${x.taille}`.localeCompare(`${y.couleur} ${y.taille}`, 'fr', { numeric: true }))
    rechercheArticle.value = ''
    dialogArticles.value = true
    chargerPrixArticles(articlesTrouves.value)
    return signaler(`${liste.length} articles pour la référence ${code} : choisissez`, true, code)
  }
  await ajouterArticle(liste[0])
}

async function ajouterArticle(infos) {
  const existante = lignes.value.find(l => l.codeBarre === infos.codeBarre)
  if (existante) {
    // Rescanner un article ajoute une pièce dans le même sens (vente ou retour)
    changerQte(existante, existante.qte < 0 ? -1 : 1)
    return signaler(`${infos.designation} — quantité : ${existante.qte}`, true, infos.codeBarre)
  }
  const prix = await prixY2(infos.codeBarre)
  const base = prix ? prix.base : arrondi(infos.prixBase)
  const courant = prix ? prix.courant : base
  lignes.value.unshift({ ...infos, qte: 1, prixUnitaire: base, prixNet: courant })
  signaler(`${infos.designation} — ajouté (${euros(courant)}${prix ? '' : ', prix MyEdisac : Y2 indisponible'})`, true, infos.codeBarre)
}

// Articles spéciaux : pas de recherche dans le catalogue ; prix Cegid s'il existe, sinon 0 à saisir
async function ajouterSpecial(a) {
  if (!etablissement.value) return signaler('Choisissez d\'abord l\'établissement', false)
  const existante = lignes.value.find(l => l.codeBarre === a.codeBarre)
  if (existante) {
    changerQte(existante, existante.qte < 0 ? -1 : 1)
    return signaler(`${a.designation} — quantité : ${existante.qte}`, true, a.codeBarre)
  }
  const prix = await prixY2(a.codeBarre)
  const p = prix ? prix.courant : 0
  lignes.value.unshift({
    codeBarre: a.codeBarre, reference: a.reference, designation: a.designation,
    couleur: '', taille: '', qte: a.qte, prixUnitaire: p, prixNet: p
  })
  signaler(`${a.designation} — ajouté${p ? '' : ' : saisissez le montant'}`, true, a.codeBarre)
}

const dernierVu = new Map()
async function onScan(texte) {
  const code = String(texte ?? '').trim()
  if (!code) return
  const maintenant = Date.now(), precedent = dernierVu.get(code) ?? 0
  dernierVu.set(code, maintenant)
  if (maintenant - precedent < DELAI_REPETITION) return
  await enregistrer(code)
}
async function ajouterSaisie() {
  const code = saisie.value.trim()
  if (!code) return
  saisie.value = ''
  await enregistrer(code)
}
const supprimerLigne = (ligne) => { lignes.value = lignes.value.filter(l => l.codeBarre !== ligne.codeBarre) }

function vider() {
  lignes.value = []
  client.value = null
  referenceInterne.value = ''
  commentaire.value = ''
  pays.value = 'FRA'
  exonere.value = false
  dernier.value = null
  dernierCode.value = ''
  idDemande = crypto.randomUUID()
}

// --------------------------------------------------------------- Création ---
async function creerTicket() {
  confirmerEnvoi.value = false
  snackbarRejet.value = false
  if (!estValide.value) return
  envoi.value = true
  try {
    const { data } = await axios.post(`${API}/ticket`, {
      idDemande,
      etablissement: etablissement.value,
      client: client.value.CustomerId,
      lignes: lignes.value.map(l => ({
        codeBarre: l.codeBarre, designation: l.designation, qte: l.qte,
        prixUnitaire: arrondi(l.prixUnitaire), prixNet: arrondi(l.prixNet)
      })),
      paiement: { mode: String(modePaiement.value || '').trim() },
      pays: pays.value,
      exonere: exonere.value,
      referenceInterne: referenceInterne.value,
      commentaire: commentaire.value
    })
    resultat.value = data
    dialogResultat.value = true
    vider()
  } catch (error) {
    console.error('ventes/ticket :', error.response?.status, error.message)
    // Motif renvoyé par l'API (contrôle des données ou refus de Cegid) ; sinon message réseau
    const s = error.response?.status
    rejet.value = error.response?.data?.message
      || (s === 401 ? 'Session expirée' : s === 403 ? 'Accès refusé' : !error.response ? 'API injoignable (réseau)' : `Erreur ${s}`)
    snackbarRejet.value = true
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
.pause { color: #bbb; align-self: center; }
.qte, .prix {
  margin: 0 6px;
  text-align: center;
  font-size: 1.05rem;
  border: 1px solid #bbb;
  border-radius: 4px;
  padding: 4px 0;
}
.qte { width: 52px; }
.prix { width: 90px; text-align: right; padding-right: 4px; }
.ligne-recente { background-color: #e0f2f1; }
.ligne-negative { background-color: #fbe9e7; }
.qte.invalide { border-color: #d32f2f; background-color: #ffebee; }
</style>
