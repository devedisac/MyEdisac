<template>
  <div>
    <v-btn
      color="primary"
      @click="triggerFileInput"
      :loading="loading"
      density="compact"
      prepend-icon="mdi-file-upload-outline"
    >
    </v-btn>

    <v-file-input
      ref="fileInput"
      v-model="file"
      accept=".xlsx,.xls"
      style="display: none"
      @change="handleFileUpload"
    />

    <!-- Dialog de choix de démarque pour les soldes -->
    <v-dialog v-model="soldeDialog" max-width="600px">
      <v-card>
        <v-card-title>
          <span class="text-h5">Choix de la démarque - Fichier Soldes</span>
        </v-card-title>
        <v-card-text>
          <p class="mb-4">Veuillez sélectionner la démarque à appliquer :</p>
          <v-radio-group v-model="selectedDemarque" :rules="[v => !!v || 'Veuillez sélectionner une démarque']">
            <v-radio label="VP (Ventes Privées)" value="VP"></v-radio>
            <v-radio label="D1 (Première démarque)" value="D1"></v-radio>
            <v-radio label="D2 (Deuxième démarque)" value="D2"></v-radio>
            <v-radio label="D3 (Troisième démarque)" value="D3"></v-radio>
            <v-radio label="D4 (EXTRA)" value="OT"></v-radio>
          </v-radio-group>
          
          <v-alert
            v-if="validationError"
            type="error"
            variant="tonal"
            class="mt-4"
          >
            {{ validationError }}
          </v-alert>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" variant="text" @click="cancelSoldeImport">
            Annuler
          </v-btn>
          <v-btn color="primary" variant="elevated" @click="confirmSoldeImport" :loading="soldeLoading">
            Valider et importer
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Dialog de progression -->
    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="text-h5">Importation en cours</span>
        </v-card-title>
        <v-card-text>
          <v-progress-linear
            :model-value="progress"
            :indeterminate="progress === 0"
            color="primary"
            height="25"
          >
            <template v-slot:default="{ value }">
              <strong>{{ Math.ceil(value) }}%</strong>
            </template>
          </v-progress-linear>
          <p class="mt-2" style="white-space: pre-line">{{ progressMessage }}</p>
          <!-- Affichage de la démarque sélectionnée -->
          <v-chip 
            v-if="selectedDemarqueDisplay" 
            color="primary" 
            variant="tonal"
            class="mt-2"
          >
            Démarque sélectionnée : {{ selectedDemarqueDisplay }}
          </v-chip>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- Notification -->
    <v-snackbar
      v-model="snackbar"
      :color="snackbarColor"
      timeout="5000"
      location="top"
    >
      {{ snackbarMessage }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="snackbar = false">
          Fermer
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import store from '../store'
import * as XLSX from 'xlsx'
import { chercherArticles } from '../outils/rechercheArticles'
import { decouper } from '../outils/cegid'

const file = ref(null)
const fileInput = ref(null)
const loading = ref(false)
const dialog = ref(false)
const progress = ref(0)
const progressMessage = ref('')
const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')

// Variables pour la gestion des soldes
const soldeDialog = ref(false)
const soldeLoading = ref(false)
const selectedDemarque = ref('')
const validationError = ref('')
let pendingExcelData = null

const DEMARQUES = ['VP', 'D1', 'D2', 'D3', 'OT']
const DEMARQUES_LIBELLES = {
  VP: 'VP (Ventes Privées)',
  D1: 'D1 (Première démarque)',
  D2: 'D2 (Deuxième démarque)',
  D3: 'D3 (Troisième démarque)',
  OT: 'D4 (EXTRA)',
}

// Affichage de la démarque sélectionnée
const selectedDemarqueDisplay = computed(() => DEMARQUES_LIBELLES[selectedDemarque.value] || '')

// Colonnes obligatoires pour chaque type
const PROMO_COLUMNS = ['REFERENCE', 'CODE_BARRE', 'PVC', 'PROMO', 'PRIX_PROMO', 'PERIODE_PROMO']
const SOLDE_COLUMNS = ['REFERENCE', 'CODE_BARRE', 'PVC', 'VP', 'D1%', 'D1€', 'D2%', 'D2€', 'D3%', 'D3€', 'OT%', 'OT€']

const triggerFileInput = () => {
  fileInput.value?.click()
}

// Remet le champ fichier à zéro pour pouvoir réimporter le même fichier
const resetFile = () => {
  file.value = null
  fileInput.value?.reset?.()
}

const handleFileUpload = async (event) => {
  const uploadedFile = event.target.files[0]
  if (!uploadedFile) return

  try {
    loading.value = true
    progress.value = 0
    progressMessage.value = 'Lecture du fichier...'

    const data = await readExcelFile(uploadedFile)
    const fileType = detectFileType(data)

    if (fileType === 'promo') {
      await processPromoFile(data)
    } else if (fileType === 'solde') {
      // Ouvrir le dialog pour choisir la démarque
      pendingExcelData = data
      selectedDemarque.value = ''
      validationError.value = ''
      soldeDialog.value = true
    } else {
      throw new Error('Format de fichier non reconnu. Veuillez vérifier les colonnes.')
    }
  } catch (error) {
    console.error("Erreur lors de l'importation:", error)
    showSnackbar(`Erreur: ${error.message}`, 'error')
    dialog.value = false
  } finally {
    // Si le dialog des soldes est ouvert, le chargement continue jusqu'à la validation ou l'annulation
    if (!soldeDialog.value) {
      loading.value = false
      resetFile()
    }
  }
}

const detectFileType = (data) => {
  if (data.length === 0) {
    throw new Error('Le fichier est vide')
  }

  const headers = Object.keys(data[0])
  const manquantes = (colonnes) => colonnes.filter(col => !headers.includes(col))

  const missingPromo = manquantes(PROMO_COLUMNS)
  if (missingPromo.length === 0) return 'promo'

  const missingSolde = manquantes(SOLDE_COLUMNS)
  if (missingSolde.length === 0) return 'solde'

  // Message précis : colonnes manquantes pour le format le plus proche du fichier
  let errorMsg = 'Colonnes manquantes : '
  if (missingPromo.length < PROMO_COLUMNS.length) {
    errorMsg += `\nPour un fichier PROMO : ${missingPromo.join(', ')}`
  }
  if (missingSolde.length < SOLDE_COLUMNS.length) {
    errorMsg += `\nPour un fichier SOLDE : ${missingSolde.join(', ')}`
  }
  throw new Error(errorMsg)
}

// Message affiché à la fin de l'import
const messageResume = (r, demarqueLibelle = '') => {
  const lignes = [`${r.trouves} articles trouvés sur ${r.lignes} lignes du fichier.`]
  if (demarqueLibelle) {
    lignes.push(`Démarque ${demarqueLibelle} appliquée.`)
    lignes.push('Articles calculés par démarque : ' + DEMARQUES.map(d => `${d}: ${r.stats[d]}`).join(' | '))
  }
  if (r.charges > 0) lignes.push(`${r.charges} article(s) absents de la page chargés depuis la base.`)
  if (r.introuvables.length) lignes.push(`${r.introuvables.length} code(s) introuvables dans la base : ${apercuCodes(r.introuvables)}`)
  if (r.supprimes > 0) {
    lignes.push(`${r.supprimes} articles hors promo retirés de la liste, ${r.conserves} conservés.`)
  } else {
    lignes.push(`Aucun article n'est passé en promo : la liste n'a pas été modifiée.`)
  }
  return lignes.join('\n')
}

const processPromoFile = async (data) => {
  dialog.value = true
  progress.value = 30
  progressMessage.value = 'Traitement du fichier promo...'

  const resultat = await updateArticles(data, 'promo')

  progress.value = 100
  progressMessage.value = messageResume(resultat)

  setTimeout(() => { dialog.value = false }, 1500)

  if (resultat.supprimes > 0) {
    showSnackbar(`Importation des promos réussie : ${resultat.conserves} articles en promo (${resultat.supprimes} retirés).`, 'success')
  } else {
    showSnackbar(`Importation terminée, mais aucun article n'est en promo : rien n'a été retiré.`, 'warning')
  }
}

const confirmSoldeImport = async () => {
  if (!selectedDemarque.value) {
    validationError.value = 'Veuillez sélectionner une démarque'
    return
  }

  validationError.value = ''
  soldeLoading.value = true
  const libelle = selectedDemarqueDisplay.value

  try {
    soldeDialog.value = false
    dialog.value = true
    progress.value = 30
    progressMessage.value = `Traitement du fichier soldes avec la démarque ${libelle}...`

    const resultat = await updateArticles(pendingExcelData, 'solde', selectedDemarque.value)

    progress.value = 100
    progressMessage.value = messageResume(resultat, libelle)

    setTimeout(() => { dialog.value = false }, 1500)

    if (resultat.supprimes > 0) {
      showSnackbar(`Importation des soldes (${libelle}) réussie : ${resultat.conserves} articles en solde (${resultat.supprimes} retirés).`, 'success')
    } else {
      showSnackbar(`Importation terminée, mais aucun article n'est en solde : rien n'a été retiré.`, 'warning')
    }
  } catch (error) {
    console.error("Erreur lors de l'importation des soldes:", error)
    showSnackbar(`Erreur: ${error.message}`, 'error')
    dialog.value = false
  } finally {
    soldeLoading.value = false
    loading.value = false
    pendingExcelData = null
    resetFile()
  }
}

const cancelSoldeImport = () => {
  soldeDialog.value = false
  pendingExcelData = null
  selectedDemarque.value = ''
  loading.value = false
  resetFile()
}

// Autres noms acceptés pour une colonne (anciens modèles de fichier)
const ALIAS_COLONNES = { 'VP%': 'VP' }
// En-têtes normalisés (espaces retirés, majuscules, alias), comme dans detectFileType
const normaliserLigne = (ligne) =>
  Object.fromEntries(Object.entries(ligne).map(([cle, valeur]) => {
    const nom = cle.trim().toUpperCase()
    return [ALIAS_COLONNES[nom] || nom, valeur]
  }))

const readExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
        // defval : toutes les colonnes de l'en-tête sont présentes sur chaque ligne, même vides.
        // Sans lui, une colonne vide sur la 1re ligne (ex. VP, D1% sur un article sans solde)
        // était absente et detectFileType la croyait manquante dans le fichier.
        resolve(XLSX.utils.sheet_to_json(firstSheet, { defval: '' }).map(normaliserLigne))
      } catch (error) {
        reject(new Error('Erreur de lecture du fichier Excel'))
      }
    }

    reader.onerror = () => reject(new Error('Erreur de lecture du fichier'))
    reader.readAsArrayBuffer(file)
  })
}

const nombre = (valeur) => parseFloat(valeur) || 0
const texte = (valeur) => String(valeur ?? '').trim()
const apercuCodes = (codes, max = 10) => codes.slice(0, max).join(', ') + (codes.length > max ? ', …' : '')

// Codes-barres par appel goapi (paramètre codebarres dans l'URL : goapi en accepte 500 au plus)
const LOT_CODES = 300

// codebarre (et EAN13) -> article, pour tous les articles de la page
const indexerParCode = (articles) => {
  const index = new Map()
  for (const marque in articles || {})
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme])
        for (const barcode in articles[marque][theme][reference]) {
          const a = articles[marque][theme][reference][barcode]
          if (!a) continue
          index.set(String(a.codebarre ?? barcode), a)
          if (a.ean13_y2 && !index.has(String(a.ean13_y2))) index.set(String(a.ean13_y2), a)
        }
  return index
}

// Charge depuis goapi (recherche exacte par lots) les codes du fichier absents de la page,
// les ajoute à la page, puis renvoie l'index à jour et les codes introuvables dans la base.
const chargerArticlesManquants = async (codes) => {
  let index = indexerParCode(store.state.articles)
  const manquants = [...new Set(codes)].filter(c => !index.has(c))
  const introuvables = []
  let charges = 0
  if (manquants.length) {
    progressMessage.value = `Chargement de ${manquants.length} article(s) absents de la page…`
    const avant = index.size
    // reference : garde-fou si goapi n'est pas encore à jour. L'ancienne version ignore codebarres et renverrait
    // TOUT le catalogue ; avec cette référence impossible elle ne renvoie rien. La nouvelle l'ignore quand codebarres est présent.
    const reponses = await Promise.all(decouper(manquants, LOT_CODES)
      .map(lot => chercherArticles({ codebarres: lot.join(','), reference: 'LISTE-CODES-BARRES' })))
    for (const r of reponses) {
      store.commit('mergeArticles', r?.articles || {})
      introuvables.push(...(r?.codesIntrouvables || []))
    }
    index = indexerParCode(store.state.articles)
    charges = manquants.filter(c => index.has(c)).length
    if (index.size === avant && !introuvables.length) introuvables.push(...manquants)
  }
  return { index, introuvables, charges }
}

// Retire de la liste tous les articles qui ne sont pas dans `aConserver`
// (et les références, thèmes et marques qui deviennent vides).
const purgerArticles = (articles, aConserver) => {
  const resultat = {}
  for (const marque in articles) {
    for (const theme in articles[marque]) {
      for (const reference in articles[marque][theme]) {
        for (const barcode in articles[marque][theme][reference]) {
          const article = articles[marque][theme][reference][barcode]
          if (!aConserver.has(article)) continue
          resultat[marque] ??= {}
          resultat[marque][theme] ??= {}
          resultat[marque][theme][reference] ??= {}
          resultat[marque][theme][reference][barcode] = article
        }
      }
    }
  }
  return resultat
}

const compterArticles = (articles) => {
  let total = 0
  for (const marque in articles)
    for (const theme in articles[marque])
      for (const reference in articles[marque][theme])
        total += Object.keys(articles[marque][theme][reference]).length
  return total
}

const updateArticles = async (excelData, fileType, demarque = null) => {
  store.state.mode = 'import'
  const totalRows = excelData.length
  // Les articles du fichier absents de la page sont d'abord chargés depuis la base (goapi)
  const { index, introuvables, charges } = await chargerArticlesManquants(excelData.map(row => texte(row.CODE_BARRE)).filter(Boolean))
  const articles = store.state.articles
  let trouves = 0
  const enPromo = new Set() // articles passés en promo / solde par cet import
  const stats = Object.fromEntries(DEMARQUES.map(d => [d, 0]))

  for (let i = 0; i < totalRows; i++) {
    const row = excelData[i]
    const codeBarre = texte(row.CODE_BARRE)

    if (codeBarre) {
      const prixBase = nombre(row.PVC)
      // Recherche par code-barres (ou EAN13) seulement : marque, thème et référence du fichier ne comptent plus
      const article = index.get(codeBarre)

      if (article) {
        trouves++
        if (prixBase > 0) article.vte_euro = String(prixBase)
        article.soldes = {}
        article.imported = true

        if (fileType === 'promo') {
          const promo = nombre(row.PROMO)
          const prixPromo = nombre(row.PRIX_PROMO)
          const periodePromo = texte(row.PERIODE_PROMO)
          if (periodePromo) article.soldes[periodePromo] = {}

          if (promo > 0 && prixPromo > 0) {
            const base = Number(article.vte_euro) || prixBase
            article.promo = String(promo)
            article.prix_promo = prixPromo
            article.type_promo = periodePromo
            article.soldes[periodePromo] = {
              promo: String(Math.round(((base - prixPromo) / base) * 100)),
              prix_promo: prixPromo,
              type_promo: periodePromo,
              prix_base: article.vte_euro,
            }
            enPromo.add(article)
          } else {
            // Pas de promo pour cet article : il sera retiré de la liste
            article.promo = ''
            article.prix_promo = ''
            article.type_promo = ''
          }
        } else if (fileType === 'solde') {
          // VP peut être saisi en fraction (0,3) ou en pourcentage (30)
          const vp = nombre(row.VP)
          const vpRatio = vp > 1 ? vp / 100 : vp

          const demarquesData = {
            VP: { prixPromo: Math.round((prixBase - prixBase * vpRatio) * 10) / 10, typePromo: 'SOLVP', pourcentage: vp },
            D1: { prixPromo: nombre(row['D1€']), typePromo: 'SOLD1', pourcentage: nombre(row['D1%']) },
            D2: { prixPromo: nombre(row['D2€']), typePromo: 'SOLD2', pourcentage: nombre(row['D2%']) },
            D3: { prixPromo: nombre(row['D3€']), typePromo: 'SOLD3', pourcentage: nombre(row['D3%']) },
            OT: { prixPromo: nombre(row['OT€']), typePromo: 'EXTRA', pourcentage: nombre(row['OT%']) },
          }

          // Enregistre chaque démarque valide dans article.soldes
          for (const d of DEMARQUES) {
            const { prixPromo, typePromo, pourcentage } = demarquesData[d]
            if (prixPromo > 0 && prixPromo < prixBase) {
              article.soldes[d] = {
                promo: String(Math.round(((prixBase - prixPromo) / prixBase) * 100)),
                prix_promo: prixPromo,
                type_promo: typePromo,
                pourcentage,
                prix_base: prixBase,
              }
              stats[d]++
            }
          }

          // Applique la démarque choisie à l'article principal
          const choisie = demarquesData[demarque]
          if (choisie && choisie.prixPromo > 0 && choisie.prixPromo < prixBase) {
            article.promo = String(Math.round(((prixBase - choisie.prixPromo) / prixBase) * 100))
            article.prix_promo = choisie.prixPromo
            article.type_promo = choisie.typePromo
            enPromo.add(article)
          } else {
            article.promo = ''
            article.prix_promo = ''
            article.type_promo = ''
          }
        }
      }
    }

    progress.value = 30 + ((i + 1) / totalRows) * 70
  }

  if (trouves === 0) {
    throw new Error(introuvables.length
      ? `Aucun article du fichier trouvé (${introuvables.length} code(s) introuvables dans la base : ${apercuCodes(introuvables)})`
      : 'Aucun article du fichier trouvé')
  }

  // Suppression des articles qui ne sont pas passés en promo.
  // S'il n'y en a aucun, on ne touche à rien (fichier probablement erroné).
  const avant = compterArticles(articles)
  let supprimes = 0
  if (enPromo.size > 0) {
    store.commit('addArticles', purgerArticles(articles, enPromo))
    store.state.currentPage = 1
    supprimes = avant - enPromo.size
  } else {
    store.commit('addArticles', articles)
  }

  return { lignes: totalRows, trouves, conserves: enPromo.size, supprimes, stats, introuvables, charges }
}

const showSnackbar = (message, color = 'success') => {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}
</script>

<style scoped>
/* Styles optionnels */
</style>