<template>
  <!-- fluid class="pa-3 align-self-start" -->
  <v-container >
    <!-- Filtres -->
    <v-row dense align="center">
      <v-col cols="6" md="1">
        <v-select
          v-model="boutique"
          :items="itemsBoutique"
          label="Établissement"
          variant="outlined"
          density="compact"
          hide-details
        ></v-select>
      </v-col>
      <v-col cols="6" md="1">
        <v-select
          v-model="mois"
          :items="[1, 3, 6, 12]"
          label="Période (± semaines)"
          variant="outlined"
          density="compact"
          hide-details
        ></v-select>
      </v-col>
      <v-col cols="12" md="3" >
        <v-btn-toggle v-model="sens" mandatory density="compact" color="primary" variant="outlined" divided>
          <v-btn value="incoming"><v-icon start>mdi-arrow-down-bold</v-icon>Entrants</v-btn>
          <v-btn value="outgoing"><v-icon start>mdi-arrow-up-bold</v-icon>Sortants</v-btn>
        </v-btn-toggle>
      </v-col>
      <v-col cols="12" md="2">
        <v-chip color="teal" variant="tonal" label>
          {{ sens === 'incoming' ? 'Entrants : avis de transfert' : 'Sortants : demandes' }}
        </v-chip>
      </v-col>
      <v-col cols="12" md="2">
        <v-text-field
          v-model="recherche"
          label="Filtrer (n°, référence, expéditeur, destinataire)"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          hide-details
          clearable
        ></v-text-field>
      </v-col>
      <!-- <v-col cols="auto">
        <v-switch v-model="seulementReste" label="Reste à traiter" color="primary" density="compact" hide-details></v-switch>
      </v-col> -->
      <v-col cols="auto">
        <v-btn color="primary" :loading="chargement" @click="charger">
          <v-icon start>mdi-refresh</v-icon>Actualiser
        </v-btn>
      </v-col>
      <v-spacer></v-spacer>
      <v-col cols="auto" class="text-caption text-grey">{{ transfertsAffiches.length }} / {{ transferts.length }} documents</v-col>
    </v-row>

    <v-row dense align="center" class="mt-1">
      
    </v-row>

    <v-alert v-if="erreur" type="error" variant="tonal" density="compact" class="mt-3" closable @click:close="erreur = ''">
      {{ erreur }}
    </v-alert>
    <v-alert v-if="avertissement" type="warning" variant="tonal" density="compact" class="mt-3">{{ avertissement }}</v-alert>

    <!-- Liste -->
    <v-table fixed-header height="70vh" class="border rounded mt-3">
      <thead>
        <tr>
          <th>N°</th>
          <th>Référence</th>
          <th>Date</th>
          <th>Expéditeur</th>
          <th>Destinataire</th>
          <th class="text-center">Articles</th>
          <th class="text-center">Quantité</th>
          <th class="text-center">Reste</th>
          <th class="text-center" style="width: 240px"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="t in transfertsAffiches" :key="t.documentNumber">
          <td class="font-weight-medium">
            {{ t.documentNumber }}
            <v-icon v-if="brouillons[cleBrouillon(t)]" size="small" color="orange" title="Pointage en cours">mdi-clipboard-edit-outline</v-icon>
          </td>
          <td>{{ t.internalReference }}</td>
          <td>{{ t.documentDate }}</td>
          <td>{{ t.sender.id }}</td>
          <td>{{ t.recipient.warehouse }}</td>
          <td class="text-center">{{ t.totalItems }}</td>
          <td class="text-center">{{ t.totalQuantity }}</td>
          <td class="text-center">
            <v-chip v-if="estRefusee(t)" size="small" color="error" variant="tonal">Refusée</v-chip>
            <v-chip v-else size="small" :color="t.remainingQuantity > 0 ? 'orange' : 'green'" variant="tonal">{{ t.remainingQuantity }}</v-chip>
          </td>
          <td class="text-center">
            <!-- Grisés pendant un chargement ou un refus en cours, et définitivement pour une demande refusée -->
            <v-btn size="small" color="primary" variant="tonal" :disabled="boutonsBloques(t)" @click="ouvrir(t)">
              <v-icon start>mdi-barcode-scan</v-icon>Pointer
            </v-btn>
            <!-- Demande de transfert reçue (sortants) encore à traiter : refus du document entier -->
            <v-btn
              v-if="peutRefuser(t)"
              size="small" color="error" variant="tonal" class="ml-1"
              :disabled="boutonsBloques(t)"
              @click="demanderRefus(t)"
            >
              <v-icon start>mdi-close-circle-outline</v-icon>Refuser
            </v-btn>
          </td>
        </tr>
        <tr v-if="!chargement && transfertsAffiches.length === 0">
          <td colspan="9" class="text-center pa-6 text-grey">Aucun document</td>
        </tr>
      </tbody>
    </v-table>

    <!-- Pointage -->
    <v-dialog v-model="dialog" fullscreen persistent>
      <v-card v-if="courant">
        <v-toolbar density="compact" color="primary">
          <v-toolbar-title>
            {{ courant.documentNumber }} · {{ courant.sender.id }} → {{ courant.recipient.warehouse }}
            <span class="text-caption ml-2">{{ courant.internalReference }}</span>
          </v-toolbar-title>
          <v-chip class="mr-2" variant="elevated" color="white">{{ totalPointe }} / {{ totalDemande }} pièces</v-chip>
          <v-btn icon :disabled="envoi" @click="fermer"><v-icon>mdi-close</v-icon></v-btn>
        </v-toolbar>

        <v-card-text class="pa-3">
          <v-row>
            <v-col cols="12" md="4">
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
              <v-alert v-if="dernier" class="mt-3" :type="dernier.ok ? 'success' : 'error'" variant="tonal" density="compact">
                {{ dernier.message }}
              </v-alert>
              <v-alert v-if="!peutValiderCegid" class="mt-3" type="info" variant="tonal" density="compact">
                Le pointage est enregistré sur cet appareil. La validation dans Cegid se fait sur les avis de transfert entrants
                (onglet « Entrants »).
              </v-alert>
            </v-col>

            <v-col cols="12" md="8">
              <v-table fixed-header height="62vh" class="border rounded">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th class="text-center">Demandée</th>
                    <th class="text-center" style="width: 190px">Pointée</th>
                    <th class="text-center">Écart</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="l in lignes" :key="l.lineId" :class="{ 'ligne-recente': l.lineId === derniereLigne }">
                    <td>
                      <div class="font-weight-medium">{{ l.description }}</div>
                      <div class="text-caption text-grey">
                        {{ l.itemCode }} · {{ l.barcode }}<span v-if="l.ean13"> · EAN {{ l.ean13 }}</span>
                      </div>
                    </td>
                    <td class="text-center font-weight-bold">{{ l.demandee }}</td>
                    <td class="text-center">
                      <v-btn icon size="x-small" variant="tonal" :disabled="envoi || l.pointee <= 0" @click="l.pointee--">
                        <v-icon>mdi-minus</v-icon>
                      </v-btn>
                      <input class="qte" type="number" min="0" step="1" inputmode="numeric" v-model.number="l.pointee" :disabled="envoi" />
                      <v-btn icon size="x-small" variant="tonal" :disabled="envoi" @click="l.pointee++">
                        <v-icon>mdi-plus</v-icon>
                      </v-btn>
                    </td>
                    <td class="text-center">
                      <v-chip size="small" variant="tonal" :color="couleurEcart(l)">{{ texteEcart(l) }}</v-chip>
                    </td>
                  </tr>
                </tbody>
              </v-table>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-btn variant="text" :disabled="envoi" @click="toutPointer">Tout pointer</v-btn>
          <v-btn variant="text" color="error" :disabled="envoi" @click="toutRemettreAZero">Remettre à zéro</v-btn>
          <v-spacer></v-spacer>
          <v-btn variant="text" :disabled="envoi" @click="fermer">Fermer</v-btn>
          <v-btn v-if="!peutValiderCegid" color="primary" :disabled="totalPointe === 0" @click="enregistrerBrouillonEtFermer">
            <v-icon start>mdi-content-save</v-icon>Enregistrer le pointage
          </v-btn>
          <v-btn v-else color="primary" :loading="envoi" :disabled="!estValide" @click="confirmation = true">
            <v-icon start>mdi-check</v-icon>{{ estExpedition ? "Valider l'envoi" : 'Valider la réception' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Confirmation d'envoi à Cegid -->
    <v-dialog v-model="confirmation" max-width="460">
      <v-card :title="estExpedition ? 'Valider l\'envoi ?' : 'Valider la réception ?'">
        <v-card-text>
          <div>{{ totalPointe }} pièce(s) pointée(s) sur {{ totalDemande }} demandée(s) ({{ courant?.documentNumber }}).</div>
          <v-switch
            v-if="totalPointe < totalDemande"
            v-model="cloturerReliquat"
            color="primary"
            density="compact"
            hide-details
            :label="`Clôturer le reliquat (${totalDemande - totalPointe} non reçue(s))`"
            class="mt-2"
          ></v-switch>
          <v-alert v-if="totalPointe < totalDemande && !cloturerReliquat" class="mt-2" type="info" variant="tonal" density="compact">
            Le reliquat restera ouvert : une réception ultérieure sera possible.
          </v-alert>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="confirmation = false">Annuler</v-btn>
          <v-btn color="primary" :loading="envoi" @click="validerReception">Envoyer à Cegid</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Confirmation du refus d'une demande de transfert -->
    <v-dialog v-model="refus.ouvert" max-width="460" persistent>
      <v-card :title="`Refuser la demande ${refus.doc?.documentNumber || ''} ?`" prepend-icon="mdi-close-circle-outline">
        <v-card-text>
          <div>
            Demande de {{ refus.doc?.recipient?.warehouse }} : {{ refus.doc?.remainingQuantity }} pièce(s) restante(s).
          </div>
          <v-alert type="warning" variant="tonal" density="compact" class="mt-3">
            La demande entière sera refusée dans Cegid Y2.
          </v-alert>
          <div class="mt-3">Motif : <b>Indisponible</b></div>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" :disabled="refus.envoi" @click="refus.ouvert = false">Annuler</v-btn>
          <v-btn color="error" :loading="refus.envoi" @click="refuser">Refuser la demande</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" :timeout="5000" location="top">{{ snackbarMessage }}</v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import axios from 'axios'
import store from '@/store'
import LecteurCodeBarres from '@/components/LecteurCodeBarresQr.vue'

// Backend (même adresse que ButtonTransfert.vue ; à adapter si besoin)
const API_TRANSFERT = 'https://my.edisac.com/api/transfert'
const API_RECEPTION = `${API_TRANSFERT}/reception`
const API_EXPEDITION = `${API_TRANSFERT}/expedition`
const API_REFUS = `${API_TRANSFERT}/refus`

// Un même code vu à moins de DELAI_REPETITION ms d'intervalle n'est compté qu'une fois
const DELAI_REPETITION = 900

const DEPOTS = ['DEPO', 'DWEB','DEPAD']
const BOUTIQUES = [
  'DK03', 'MN01', 'EN11', 'FT04', 'LI02', 'RO06',
  'AR09', 'CO18', 'HB21',
  'BR08', 'NP19', 'GE22', 'OO10',
  'LO07',
  'CA24', 'VX05', 'PR25'
]
const itemsBoutique = computed(() => {
  const liste = [...DEPOTS, ...BOUTIQUES]
  const courant = store.state.etablissement
  if (courant && !liste.includes(courant)) liste.unshift(courant)
  return liste
})

const boutique = ref(store.state.etablissement || 'MN01')
const sens = ref('incoming')
// Entrants = TransferNotice (expédition validée par l'expéditeur) ; sortants = TransferRequest.
const type = computed(() => (sens.value === 'incoming' ? 'TransferNotice' : 'TransferRequest'))
const mois = ref(6)
const recherche = ref('')
const seulementReste = ref(true)

const transferts = ref([])
const chargement = ref(false)
const erreur = ref('')
const avertissement = ref('')

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')
const afficher = (message, color = 'success') => {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}

const entetes = () => ({ Authorization: `Bearer ${store.state.user?.token}` })

// ------------------------------------------------------------------ Liste ---
async function charger() {
  if (!boutique.value) return
  chargement.value = true
  erreur.value = ''
  avertissement.value = ''
  try {
    const { data } = await axios.get(API_TRANSFERT, {
      params: { store: boutique.value, direction: sens.value, type: type.value, weeks: mois.value },
      headers: entetes()
    })
    const liste = data[sens.value] || []
    transferts.value = [...liste].sort(
      (a, b) => b.documentDate.localeCompare(a.documentDate) || (b.number || 0) - (a.number || 0)
    )
    avertissement.value = data.ean13Warning || ''
    chargerBrouillons()
  } catch (e) {
    transferts.value = []
    erreur.value = e.response?.data?.message || e.message
  } finally {
    chargement.value = false
  }
}

const transfertsAffiches = computed(() => {
  const mot = (recherche.value || '').trim().toLowerCase()
  return transferts.value.filter(t => {
    if (seulementReste.value && !(t.remainingQuantity > 0)) return false
    if (!mot) return true
    return [t.documentNumber, t.internalReference, t.followUpReference, t.sender.id, t.recipient.warehouse]
      .some(v => String(v || '').toLowerCase().includes(mot))
  })
})

watch([boutique, sens, type, mois], charger)
onMounted(charger)

// ------------------------------------------------------------- Brouillons ---
// Le pointage en cours survit à un rechargement (tablette) ; clé = type + document + établissement.
const brouillons = ref({})
const cleBrouillon = t => `pointage_${t.type}_${t.documentNumber}_${boutique.value}`

function chargerBrouillons() {
  const res = {}
  try {
    for (const t of transferts.value) {
      const brut = localStorage.getItem(cleBrouillon(t))
      if (brut) res[cleBrouillon(t)] = JSON.parse(brut)
    }
  } catch { /* stockage indisponible */ }
  brouillons.value = res
}
function sauverBrouillon() {
  if (!courant.value) return
  try {
    const cle = cleBrouillon(courant.value)
    const pointees = Object.fromEntries(lignes.value.filter(l => l.pointee > 0).map(l => [l.lineId, l.pointee]))
    if (Object.keys(pointees).length === 0) localStorage.removeItem(cle)
    else localStorage.setItem(cle, JSON.stringify({ pointees }))
    chargerBrouillons()
  } catch { /* ignoré */ }
}
function supprimerBrouillon(t) {
  try { localStorage.removeItem(cleBrouillon(t)) } catch { /* ignoré */ }
}

// --------------------------------------------------------------- Pointage ---
const dialog = ref(false)
const courant = ref(null)
const lignes = ref([])
const scanActif = ref(true)
const saisie = ref('')
const dernier = ref(null)
const derniereLigne = ref(null)
const envoi = ref(false)
const confirmation = ref(false)
const cloturerReliquat = ref(true)   // par défaut : on solde le TransferNotice
let operationUid = ''

// Entrant + TransferNotice → réception (ReceivedTransfer) ; sortant + TransferRequest → expédition (SentTransfer), la demande est soldée.
const estExpedition = computed(() => !!courant.value && courant.value.type === 'TransferRequest' && sens.value === 'outgoing')
const peutValiderCegid = computed(() => !!courant.value && (estExpedition.value || (courant.value.type === 'TransferNotice' && sens.value === 'incoming')))

function ouvrir(t) {
  if (boutonsBloques(t)) return
  courant.value = t
  const brouillon = brouillons.value[cleBrouillon(t)]?.pointees || {}
  lignes.value = t.lines.map(l => ({
    lineId: l.lineId,
    itemId: l.itemId,
    itemCode: l.itemCode,
    barcode: l.barcode,
    ean13: l.ean13_y2 || '',
    description: l.description,
    demandee: l.remainingQuantity ?? l.quantity,
    pointee: Number(brouillon[l.lineId]) || 0
  })).filter(l => l.demandee > 0)
  dernier.value = null
  derniereLigne.value = null
  scanActif.value = true
  cloturerReliquat.value = true
  operationUid = crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`
  dialog.value = true
  bip(true) // le clic d'ouverture autorise le son sur iPad
}

function fermer() {
  sauverBrouillon()
  dialog.value = false
}
function enregistrerBrouillonEtFermer() {
  sauverBrouillon()
  dialog.value = false
  afficher(`Pointage de ${courant.value.documentNumber} enregistré sur cet appareil`)
}

watch(lignes, () => { if (dialog.value) sauverBrouillon() }, { deep: true })

const totalDemande = computed(() => lignes.value.reduce((t, l) => t + l.demandee, 0))
const totalPointe = computed(() => lignes.value.reduce((t, l) => t + (Number(l.pointee) || 0), 0))
const estValide = computed(
  () =>
    lignes.value.length > 0 &&
    totalPointe.value > 0 &&
    lignes.value.every(l => Number.isInteger(l.pointee) && l.pointee >= 0 && l.pointee <= l.demandee)
)

const ecart = l => l.pointee - l.demandee
const couleurEcart = l => (ecart(l) === 0 ? 'green' : ecart(l) < 0 ? 'orange' : 'red')
const texteEcart = l => (ecart(l) === 0 ? 'OK' : ecart(l) < 0 ? `manque ${-ecart(l)}` : `+${ecart(l)} en trop`)

const toutPointer = () => lignes.value.forEach(l => (l.pointee = l.demandee))
const toutRemettreAZero = () => lignes.value.forEach(l => (l.pointee = 0))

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
  } catch { /* pas de son */ }
  navigator.vibrate?.(ok ? 30 : [80, 40, 80])
}

// ------------------------------------------------------------------- Scan ---
const dernierVu = new Map()

function signaler(message, ok, ligne = null) {
  dernier.value = { message, ok }
  derniereLigne.value = ligne?.lineId ?? null
  bip(ok)
}

function pointerCode(code) {
  // un code-barres Y2 ou l'EAN13 ; plusieurs lignes possibles : on remplit la première non complète
  const candidates = lignes.value.filter(l => l.barcode === code || (l.ean13 && l.ean13 === code))
  if (candidates.length === 0) return signaler(`Code ${code} absent de ce document`, false)
  const cible = candidates.find(l => l.pointee < l.demandee)
  if (!cible) return signaler(`${candidates[0].description} — quantité demandée déjà atteinte`, false, candidates[0])
  cible.pointee++
  signaler(`${cible.description} — ${cible.pointee} / ${cible.demandee}`, true, cible)
}

function onScan(texte) {
  const code = String(texte ?? '').trim()
  if (!code) return
  const maintenant = Date.now()
  const precedent = dernierVu.get(code) ?? 0
  dernierVu.set(code, maintenant) // tant que le code reste devant la caméra, un seul comptage
  if (maintenant - precedent < DELAI_REPETITION) return
  pointerCode(code)
}

function ajouterSaisie() {
  const code = saisie.value.trim()
  if (!code) return
  saisie.value = ''
  pointerCode(code)
}

// ------------------------------------------------------------- Validation ---
// ------------------------------------------------------------------ Refus ---
// Seulement pour une demande de transfert (sortants) qui a encore un reste à envoyer
const peutRefuser = t => sens.value === 'outgoing' && t.type === 'TransferRequest' && Number(t.remainingQuantity) > 0
const MOTIF_REFUS = 'IND'   // code motif Cegid « Indisponible »
const refus = ref({ ouvert: false, doc: null, envoi: false })
// Demandes refusées pendant la session : la ligne reste affichée avec ses boutons grisés (pas de rechargement de la liste)
const refusees = ref({})
const estRefusee = t => !!refusees.value[t.documentNumber]
const boutonsBloques = t => chargement.value || refus.value.envoi || estRefusee(t)

function demanderRefus(t) {
  if (boutonsBloques(t)) return
refus.value = { ouvert: true, doc: t, envoi: false }
}

async function refuser() {
  const doc = refus.value.doc
  if (!doc || refus.value.envoi) return
  refus.value.envoi = true
  try {
    await axios.post(API_REFUS, {
      stub: doc.stub,
      number: doc.number,
      reasonId: MOTIF_REFUS
    }, { headers: entetes() })
    supprimerBrouillon(doc)           // un pointage en cours de cette demande n'a plus lieu d'être
    refusees.value = { ...refusees.value, [doc.documentNumber]: true }
    refus.value.ouvert = false
    afficher(`Demande ${doc.documentNumber} refusée`)
  } catch (e) {
    console.error('refus :', e.response?.status, e.message)
    afficher(e.response?.data?.message || "Erreur : la demande n'a pas été refusée", 'error')
  } finally {
    refus.value.envoi = false
  }
}

async function validerReception() {
  if (!estValide.value || envoi.value) return
  envoi.value = true
  const doc = courant.value
  try {
    const { data } = await axios.post(
      estExpedition.value ? API_EXPEDITION : API_RECEPTION,
      {
        store: boutique.value,
        stub: doc.stub,
        number: doc.number,
        lines: lignes.value.filter(l => l.pointee > 0).map(l => ({ lineId: l.lineId, itemId: l.itemId, quantity: l.pointee })),
        closeRemainder: cloturerReliquat.value,
        comment: `Pointage MyEdisac - ${store.state.user?.username || ''}`,
        operationUid // identique si l'utilisateur réessaie : pas de doublon côté Cegid
      },
      { headers: entetes() }
    )
    supprimerBrouillon(doc)
    confirmation.value = false
    dialog.value = false
    const numero = data.documents?.[0] ? `${data.documents[0].stub}${data.documents[0].number}` : (data.documentNumber || '')
    afficher(estExpedition.value ? `Envoi ${numero} créé, demande ${doc.documentNumber} soldée` : `Réception ${numero} créée pour ${doc.documentNumber}`)
    await charger()
  } catch (e) {
    console.error('reception :', e.response?.status, e.message)
    confirmation.value = false
    afficher(e.response?.data?.message || "Erreur : le document n'a pas été envoyé", 'error')
  } finally {
    envoi.value = false
  }
}
</script>

<style scoped>
.v-table { font-size: 0.85rem; }
.v-table th { background-color: #f5f5f5; font-weight: 600; }
.zone-camera { height: 260px; background: #000; border-radius: 6px; overflow: hidden; position: relative; }
.zone-camera .pause { color: #fff; display: flex; height: 100%; align-items: center; justify-content: center; }
.qte { width: 56px; text-align: center; margin: 0 6px; border: 1px solid #bbb; border-radius: 4px; padding: 4px; }
.ligne-recente { background-color: #e8f5e9; }
</style>
