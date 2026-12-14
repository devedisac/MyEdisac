<template>
    <v-btn density="compact" @click="exportDialog=true" color="success" ><v-icon icon="mdi-file-excel"></v-icon></v-btn> 
    <!-- <v-icon @click="exportDialog=true" color="success" icon="mdi-file-excel" class="exporter"></v-icon> -->
    <div class="text-center pa-4">
      <v-dialog
        v-model="exportDialog"
        width="auto"
      >
        <v-card
          :max-width="props.type=='produits'?'700':'600'"
          prepend-icon="$error"
          :text="props.type=='produits'?'Vous voulez vraiment exporter les articles?':`Vous voulez vraiment exporter la réception ${store.state.numeroBon}?`"
          title="EXCEL"
        >
             <v-card-actions v-if="props.type!='produits'">
                <v-btn
                  density="compact"
                    text="Annuler"
                    @click="exportDialog = false"
                    variant="plain"
                    color="secondary"
                ></v-btn>
                <v-btn v-if="props.type!='produits'"
                    density="compact"
                    color="green"
                    text="Exporter"
                    @click="downloadFile('reception')"
                    variant="plain"
                ></v-btn>
            </v-card-actions>   
          <v-tabs v-if="props.type=='produits'"
            v-model="tab"

          > 
            <v-tab value="one" color="green">Articles</v-tab>
            <v-tab value="two" color="red">Promo</v-tab>
            <!-- <v-tab value="three">Promo</v-tab> -->
          </v-tabs>

          <v-card-text v-if="props.type=='produits'">
            <v-tabs-window v-model="tab">
              <v-tabs-window-item value="one">
                <v-btn density="compact"  text="Annuler"  @click="exportDialog = false"  variant="plain"  color="warning"></v-btn>
                <v-btn density="compact" text="Articles" @click="downloadFile('articles');exportDialog = false" variant="plain" color="green"></v-btn>
                <v-btn density="compact" text="Prix" @click="downloadFile('prix')" variant="plain" color="red"></v-btn>
                <v-btn density="compact" text="Répartition" @click="downloadFile('repart')" variant="plain" color="info"></v-btn>
              </v-tabs-window-item>

              <v-tabs-window-item value="two">
                <v-row style="margin-top: 1px;">
                  <v-col>
                    <v-btn   text="Annuler"  @click="exportDialog = false"    color="secondary"></v-btn>
                  </v-col>
                  <v-col>
                    <v-autocomplete item-title="libelle" item-value="code" :return-object="false" density="compact" variant="outlined" small-chips solo label="Promo" :items="itemPromos" :loading="chargementPeriodes" v-model="codePromo" ></v-autocomplete>
                  </v-col>
                  <v-col>
                    <v-text-field density="compact" prefix="%" min="0" label="Promo" type="number" solo v-model="promo" variant="outlined" ></v-text-field>
                  </v-col>
                  <v-col>
                    <v-btn  prepend-icon="mdi-file-excel" color="green" text="Exporter" @click="downloadFile('promo')"  ></v-btn>
                  </v-col>
                </v-row>
              </v-tabs-window-item>
            </v-tabs-window>
          </v-card-text>
        </v-card>
      </v-dialog>
      <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000" location="top">
        {{ snackbarMessage }}
      </v-snackbar>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import exportFromJSON from 'export-from-json'
import { codesPromo, libellePeriode, chargementPeriodes } from './outils/periodesPromo'
import * as XLSX from 'xlsx'
import store from './store'

const props = defineProps({
  type: {
    type: String
  }
})

// Saison utilisée dans le nom du fichier de soldes : à mettre à jour à chaque saison
const SAISON_SOLDES = 'H25'

const exportDialog = ref(false)
const tab = ref(null)
// Périodes promo Cegid de l'établissement (outils/periodesPromo.js, comme la recherche et Color.vue) :
// le code finit dans le nom du fichier, que l'ETL envoie à Cegid comme période de prix.
// « SOLDES » n'est pas une période Cegid : c'est le modèle de soldes (colonnes D1, D2, D3, VP).
const itemPromos = computed(() => [
  { libelle: 'SOLDES — modèle de soldes (D1, D2, D3, VP)', code: 'SOLDES' },
  ...codesPromo().map(code => ({ libelle: libellePeriode(code), code }))
])
const codePromo = ref()
const promo = ref()

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('warning')
const afficher = (message, color = 'warning') => {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}

const HEADERS_PROMO = [
  'REFERENCE', 'ALIAS', 'DESIGNATION', 'CODE_MARQUE', 'MARQUE', 'COLLECTION',
  'CODE_THEME', 'THEME', 'REFOURN', 'CODE_BARRE', 'CODE_COULEUR', 'COULEUR',
  'TAILLE', 'PVC', 'PROMO', 'PRIX_PROMO', 'PERIODE_PROMO'
]
const HEADERS_SOLDES = [
  'REFERENCE', 'ALIAS', 'DESIGNATION', 'CODE_MARQUE', 'MARQUE', 'COLLECTION',
  'CODE_THEME', 'THEME', 'REFOURN', 'CODE_BARRE', 'CODE_COULEUR', 'COULEUR',
  'TAILLE', '', 'PVC', 'VP', 'PAYS', 'D1%', 'D1€', 'D2%', 'D2€',
  'D3%', 'D3€', 'OT%', 'OT€', 'CORRECTION'
]
// Ligne de référence du fichier de soldes (texte, ignorée à l'import car sans code-barres)
const FORMULES_SOLDES = [
  '', '', '', '', '', '', '', '', '', '', '', '', '', '',
  '', '', '',
  '=IF(P2="","",P2)', // D1%
  '=IF(R2="","",ROUND(O2-O2*R2,1))', // D1€
  '=IF(R2>40%,R2,R2+10%)', // D2%
  '=IF(R2="","",ROUND(O2-O2*T2,1))', // D2€
  '=IF(T2>40%,T2,T2+10%)', // D3%
  '=IF(R2="","",ROUND(O2-O2*V2,1))', // D3€
  '=IF(T2>40%,T2,T2+10%)', // OT%
  '=IF(T2="","",ROUND(O2-O2*X2,1))', // OT€
  ''
]
const HEADERS_PRIX = [
  'REFERENCE', 'ALIAS', 'DESIGNATION', 'CODE_MARQUE', 'MARQUE', 'COLLECTION',
  'CODE_THEME', 'THEME', 'REFOURN', 'CODE_BARRE', 'CODE_COULEUR', 'COULEUR',
  'TAILLE', 'EAN13', 'SOUS_FAMILLE', 'PRIX_ACHAT', 'PVC'
]
// Magasins de la répartition, dans l'ordre du fichier modèle
const MAGASINS_REPART = [
  'DWEB', 'AR09', 'CO18', 'DK03', 'EN11', 'FT04', 'HB21', 'LI02', 'MN01', 'RO06',
  'BR08', 'GE22', 'NP19', 'OO10', 'LO07', 'CA24', 'PR25', 'VX05'
]
const HEADERS_REPART = [
  'REFERENCE', 'ALIAS', 'DESIGNATION', 'CODE_MARQUE', 'MARQUE', 'COLLECTION',
  'CODE_THEME', 'THEME', 'REFOURN', 'CODE_BARRE', 'CODE_COULEUR', 'COULEUR',
  'TAILLE', 'EAN13', 'SOUS_FAMILLE', ...MAGASINS_REPART, 'DMIN', 'DMAX'
]
// Boutiques comptées dans STOCK_BOUTIQUE_GLOBAL (mêmes que « stockMagasins » de CodeArticle.vue)
const BOUTIQUES = [
  'DK03', 'MN01', 'EN11', 'FT04', 'LI02', 'RO06', // France Nord
  'AR09', 'CO18', 'HB21', // Pas-de-Calais
  'BR08', 'NP19', 'GE22', 'OO10', // Belgique
  'LO07', // Longchamp
  'CA24', 'VX05', 'PR25' // Etrier
]
const HEADERS_ARTICLES = [
  'REFERENCE', 'ALIAS', 'DESIGNATION', 'CODE_MARQUE', 'MARQUE', 'COLLECTION',
  'CODE_THEME', 'THEME', 'REFOURN', 'CODE_BARRE', 'CODE_COULEUR', 'COULEUR',
  'TAILLE', 'PRIX_ACHAT', 'PVC', 'PRIX_BAS', 'OUTLET', 'PROMO', 'PRIX_PROMO', 'PERIODE_PROMO',
  'EAN13', 'SOUS_FAMILLE', 'DIMENSIONS', 'VOLUME', 'POIDS', 'CODEDOUANE','COMPO',
  'STOCK_DEPO', 'STOCK_DWEB', 'STOCK_BOUTIQUE_GLOBAL', 'STOCK_RECEP', 'STOCK_PHOTO',
  ...MAGASINS_REPART, 'DMIN', 'DMAX'
]
const NOM_FEUILLE_INTRANET = 'Export_Produit_Intranet'
const LARGEURS_COLONNES = [
  { wch: 15 }, { wch: 15 }, { wch: 25 }, { wch: 12 }, { wch: 10 },
  { wch: 10 }, { wch: 10 }, { wch: 15 }, { wch: 12 }, { wch: 15 },
  { wch: 12 }, { wch: 10 }, { wch: 8 }, { wch: 5 }, { wch: 8 },
  { wch: 10 }, { wch: 5 }, { wch: 5 }, { wch: 8 }, { wch: 8 },
  { wch: 5 }, { wch: 8 }, { wch: 5 }, { wch: 8 }, { wch: 5 }, { wch: 10 }
]

// Date au format AAAAMMJJ_HHMMSS, indépendante de la langue du navigateur
const horodatage = () => {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
}
const utilisateur = () => (store.state.user?.username || 'USER').toUpperCase()
const arrondi = (valeur, decimales) => {
  const k = 10 ** decimales
  return Math.round(valeur * k) / k
}

// Période choisie : la liste renvoie le code (objet ou texte gardés par sécurité)
function codePromoChoisi() {
  const v = codePromo.value
  if (!v) return ''
  if (typeof v === 'object') return v.code || ''
  const texte = String(v).trim()
  const item = itemPromos.value.find(i => i.code === texte || i.libelle.toLowerCase() === texte.toLowerCase())
  return item ? item.code : texte.toUpperCase()
}

// Tous les articles du store sous forme de liste
function listerArticles() {
  const liste = []
  const articles = store.state.articles || {}
  for (const marque in articles) {
    for (const theme in articles[marque]) {
      for (const reference in articles[marque][theme]) {
        for (const cab in articles[marque][theme][reference]) {
          liste.push(articles[marque][theme][reference][cab])
        }
      }
    }
  }
  return liste
}

const champsCommuns = (a) => ({
  REFERENCE: a.reference_y2 || '',
  ALIAS: a.reference_y2  || '',
  DESIGNATION: a.designation || '',
  CODE_MARQUE: a.code_marque || '',
  MARQUE: a.marque || '',
  COLLECTION: a.collection || '',
  CODE_THEME: a.code_theme || '',
  THEME: a.theme || '',
  REFOURN: a.ref_fourn || '',
  CODE_BARRE: a.codebarre || '',
  CODE_COULEUR: a.code_couleur || '',
  COULEUR: a.couleur || '',
  TAILLE: a.taille || ''
})

function ligneSimplePromo(a, code) {
  const pct = Number(promo.value)
  const vte = parseFloat(a.vte_euro)
  const prixPromo = Number(a.prix_promo)
  return {
    ...champsCommuns(a),
    PVC: vte,
    PROMO: pct > 0
      ? `${pct}%`
      : (prixPromo > 0 ? `${Math.round(((a.vte_euro - a.prix_promo) / a.vte_euro) * 100)}%` : ''),
    PRIX_PROMO: pct > 0
      ? Math.round((vte - vte * pct / 100) * 10) / 10
      : (prixPromo > 0 ? a.prix_promo : ''),
    PERIODE_PROMO: code || a.type_promo
  }
}

function ligneSoldes(a) {
  // VP de l'article, sinon % saisi (vérifié avant l'export : pas de valeur par défaut cachée)
  const vp = parseFloat(a.vp) || Number(promo.value) / 100
  const pvc = parseFloat(a.pvc || a.vte_euro) || 0
  // Mêmes règles que les formules Excel : on n'ajoute 10 % que tant que le taux ne dépasse pas 40 %
  const suivant = (taux) => arrondi(taux > 0.4 ? taux : taux + 0.1, 2)
  const d1 = arrondi(vp, 2)
  const d2 = suivant(d1)
  const d3 = suivant(d2)
  const ot = suivant(d2)
  const euro = (taux) => Math.round((pvc - pvc * taux) * 10) / 10
  return {
    ...champsCommuns(a),
    PVC: pvc,
    VP: vp,
    PAYS: a.pays || '',
    'D1%': d1,
    'D1€': euro(d1),
    'D2%': d2,
    'D2€': euro(d2),
    'D3%': d3,
    'D3€': euro(d3),
    'OT%': ot,
    'OT€': euro(ot),
    CORRECTION: ''
  }
}

function exporterPromo() {
  const code = codePromoChoisi()
  if (!code) return afficher('Choisissez une période de promo')

  const articles = listerArticles()
  if (!articles.length) return afficher('Aucun article à exporter')

  const soldes = code === 'SOLDES'
  if (soldes && !(Number(promo.value) > 0) && !articles.some(a => parseFloat(a.vp) > 0)) {
    return afficher('Saisissez le % de VP pour les soldes')
  }

  const headers = soldes ? HEADERS_SOLDES : HEADERS_PROMO
  const wsData = [headers]
  if (soldes) wsData.push(FORMULES_SOLDES)
  for (const a of articles) {
    const ligne = soldes ? ligneSoldes(a) : ligneSimplePromo(a, code)
    wsData.push(headers.map(h => ligne[h] ?? ''))
  }

  const ws = XLSX.utils.aoa_to_sheet(wsData)
  ws['!cols'] = LARGEURS_COLONNES
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Soldes')

  const nom = soldes
    ? `SOLDES_${SAISON_SOLDES}_${horodatage()}_${utilisateur()}`
    : `PROMO_${code}_${horodatage()}_${utilisateur()}`
  XLSX.writeFile(wb, `${nom}.xlsx`)
  exportDialog.value = false
}

// Écrit un fichier .xlsx à partir d'une liste d'objets, dans l'ordre des colonnes demandé
function ecrireXlsx(headers, lignes, nomFichier) {
  const ws = XLSX.utils.aoa_to_sheet([headers, ...lignes.map(l => headers.map(h => l[h] ?? ''))])
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, NOM_FEUILLE_INTRANET)
  XLSX.writeFile(wb, `${nomFichier}.xlsx`)
}

// Fichier « Prix » : prix d'achat et prix public à compléter
function exporterPrix() {
  const articles = listerArticles()
  if (!articles.length) return afficher('Aucun article à exporter')

  const lignes = articles.map(a => ({
    ...champsCommuns(a),
    EAN13: a.ean13_y2 || '',
    SOUS_FAMILLE: a.code_sousfamille ?? '',
    PRIX_ACHAT: '',
    PVC: parseFloat(a.vte_euro) || ''
  }))
  ecrireXlsx(HEADERS_PRIX, lignes, `PRIX_${horodatage().replace('_', '-')}_${store.state.user?.username || 'user'}`)
  exportDialog.value = false
}

// Fichier « Répartition » : stock mini par magasin
function exporterRepart() {
  const articles = listerArticles()
  if (!articles.length) return afficher('Aucun article à exporter')
  
  
  const lignes = articles.map(a => {
    const ligne = {
      ...champsCommuns(a),
      EAN13: a.ean13_y2 || '',
      SOUS_FAMILLE: a.code_sousfamille ?? '',
      DMIN: a.repart?.DMIN ?? 0,
      DMAX: a.repart?.DMAX ?? 0
    }
    for (const magasin of MAGASINS_REPART) ligne[magasin] = Number(a.repart?.[magasin]) || 0
    return ligne
  })
  ecrireXlsx(HEADERS_REPART, lignes, `REPART_${horodatage().replace('_', '-')}_${store.state.user?.username || 'user'}`)
  exportDialog.value = false
}

// Fichier « Articles » : toutes les données de l'article (prix, stock, répartition…)
function exporterArticles() {
  const articles = listerArticles()
  if (!articles.length) return afficher('Aucun article à exporter')

  const lignes = articles.map(a => {
    const prixPromo = Number(a.prix_promo)
    const stock = a.stock || {}
    const ligne = {
      ...champsCommuns(a),
      PRIX_ACHAT: '',
      PVC: parseFloat(a.vte_euro) || '',
      PRIX_BAS: '',
      OUTLET: '',
      PROMO: prixPromo > 0 ? `${Math.round(((a.vte_euro - a.prix_promo) / a.vte_euro) * 100)}%` : '',
      PRIX_PROMO: prixPromo > 0 ? a.prix_promo : '',
      PERIODE_PROMO: a.type_promo || '',
      EAN13: a.ean13_y2 || '',
      SOUS_FAMILLE: a.code_sousfamille ?? '',
      DIMENSIONS: a.dimension ?? '',
      VOLUME: a.volume ?? '',
      POIDS: a.poidsnet ?? '',
      CODEDOUANE: a.code_catdouanie ?? '',
      COMPO: a.code_composition ?? '',
      STOCK_DEPO: Number(stock.DEPO) || 0,
      STOCK_DWEB: Number(stock.DWEB) || 0,
      STOCK_BOUTIQUE_GLOBAL: BOUTIQUES.reduce((total, magasin) => total + (Number(stock[magasin]) || 0), 0),
      STOCK_RECEP: Number(stock.RECEP) || 0,
      STOCK_PHOTO: Number(stock.PHOTO) || 0,
      DMIN: a.repart?.DMIN ?? 0,
      DMAX: a.repart?.DMAX ?? 0
    }
    for (const magasin of MAGASINS_REPART) ligne[magasin] = Number(a.repart?.[magasin]) || 0
    return ligne
  })
  ecrireXlsx(HEADERS_ARTICLES, lignes, `articles_${horodatage().slice(0, 8)}_${store.state.user?.username || 'user'}`)
  exportDialog.value = false
}

function exporterReception() {
  const data = store.state.articlesFripe
  if (!data || !data.length) return afficher('Aucune donnée à exporter')

  exportFromJSON({
    data,
    fileName: `FRIPE_DEPO_${store.state.numeroBon}_${horodatage()}`,
    exportType: exportFromJSON.types.xls
  })
  exportDialog.value = false
}

function downloadFile(type) {
  try {
    if (type === 'promo') exporterPromo()
    else if (type === 'articles') exporterArticles()
    else if (type === 'prix') exporterPrix()
    else if (type === 'repart') exporterRepart()
    else if (type === 'reception') exporterReception()
  } catch (error) {
    console.error('Export Excel :', error)
    afficher("Erreur lors de l'export", 'error')
  }
}
</script>
