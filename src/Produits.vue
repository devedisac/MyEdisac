<!-- <template>
  
 <div class="container" style="margin-top: 1em;">
    <div class="raw">
    <div class="col-1">
    </div>
    <div class="col-11">
      <v-progress-linear  v-if="store.state.waiting"  color="antiquewhite" indeterminate></v-progress-linear>
      <v-row>
        <v-col cols="1">
          <JsonToExcel v-if="['A'].find(el=>el==store.state.user.groupe)"></JsonToExcel>
        </v-col>
        <v-col cols="1">
          <v-btn density="compact" v-if="['A'].find(el=>el==store.state.user.groupe)" @click="refreshPrices(store.state.etablissement,store.state.date)" color="primary" ><v-icon icon="mdi-refresh"></v-icon></v-btn>   
        </v-col>
        <v-col cols="1">
          <v-btn density="compact" v-if="['A'].find(el=>el==store.state.user.groupe)" @click="importExport()" color="grey" ><v-icon icon="mdi-database-export-outline"></v-icon></v-btn>   
        </v-col>
      </v-row>
        <div v-for="marque in store.state.articles">
          <div v-for="theme in marque">
            <h4 style="color:grey"> {{ theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].marque }} | {{ theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].theme }} </h4> 
            <Theme :theme="theme"></Theme>
            <br>
            <br>
          </div>
        </div>
    </div>
  </div> 
  <v-dialog v-model="progressDialog" width="auto"
  >
    <v-progress-circular :model-value="cpt" :rotate="360" :size="100" :width="15" color="danger">
      <template v-slot:default> {{ cpt }} % </template>
    </v-progress-circular>
  </v-dialog>
   <div class="text-center pa-4">
      <v-dialog v-model="importDialog" width="600">
        <v-card title="Import Exopéra" width="600">
            <v-card-text>
              <h6> Les modifications de prix seront importés dans Exopéra à {{ getNextHalfHour() }}.</h6>
            </v-card-text>
            <template v-slot:actions>
                <v-btn
                class="ms-auto"
                text="Ok"
                @click="importDialog = false"
                ></v-btn>
            </template>
        </v-card>
      </v-dialog>
    </div>
</div> 

</template>
<script setup>
  import Theme from './Theme.vue';
  import axios from 'axios'
  import {onMounted, ref } from 'vue'
  import store from './store'
  import JsonToExcel from './JsonToExcel.vue';
  let progressDialog=ref(false)
  let cpt=ref(0)
  let importDialog=ref(false)
  async function importExport(){
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'https://my.edisac.com/api/scheduledTasksY2',
      // url: 'http://localhost:8282/apimyedisac/scheduledTasksY2',
      headers: { 
          'Content-Type': 'application/json'
        },
      data: {
          first: 2265,
          second: 24551,
          third: 3389,
          user:store.state.user
      }
    }

    return axios.request(config)
    .then((response) => { 
      if(response.data.statut=='ok'){
        importDialog.value=true
      }
    })
    .catch((error) => {
    //console.log(error);
    });
  }
  function getNextHalfHour(dateInput = new Date()) {
    // Conversion en objet Date si nécessaire
    const date = new Date(dateInput);
    
    // Récupérer les heures et minutes
    let hours = date.getHours();
    const minutes = date.getMinutes();
    
    // Déterminer si on passe à l'heure suivante
    if (minutes >= 30) {
      hours = (hours + 1) % 24; // % 24 pour gérer le passage à minuit
    }
    
    // Formatage avec padding à 2 chiffres pour les heures
    const formattedHours = hours.toString().padStart(2, '0');
    
    return `${formattedHours}h30`;
  }
  async function refreshPrices(etablissement,date){
    progressDialog.value=true
    let max=Object.values(store.state.articles)
      .flatMap(marque => Object.values(marque))  // Récupère tous les objets trad
      .flatMap(theme => Object.keys(theme))      // Récupère toutes les clés des trad
      .length;
    let i=0            
    for(let marque in store.state.articles){
      for (let theme in store.state.articles[marque]){
        for (let ref in store.state.articles[marque][theme]){
          cpt.value=100*(i/max).toFixed(2)
          await refreshPrice(store.state.articles[marque][theme][ref],etablissement,date)
          await refreshStock(store.state.articles[marque][theme][ref])
          i++
        }
      }
    }
    progressDialog.value=false
  }
  async function getBarCodes(reference){
    let barCodes=''
    for (let barcode in reference ){
      barCodes=barCodes+`&barcodes=${reference[barcode].codebarre}`
    }
    return barCodes
  }
  async function refreshPrice(reference,etablissement,date){
    let referenceCol= reference[Object.keys(reference)[0]]
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement}/selling-prices/v1?taxExcluded=false&date=${date}${ await getBarCodes(reference)}`, //
      
      
      headers: { 
        'Authorization': `Bearer ${store.state.token_y2}`, 
        'Content-Type': 'application/json'
      }
    };
    // console.log(config.url);
    axios.request(config)
    .then((response) => {
      for( let price in response.data.prices){
        // if(response.data.prices[price].periodId!=store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].type_promo){
          if(response.data.prices[price].unitPrice.base!=response.data.prices[price].unitPrice.current){
            store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].prix_promo=response.data.prices[price].unitPrice.current.toFixed(1)
            store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].type_promo=response.data.prices[price].periodId
            store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].vte_euro=response.data.prices[price].unitPrice.base.toFixed(3)
          }else{
            store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].prix_promo=0
            store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].type_promo=''
            store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].vte_euro=response.data.prices[price].unitPrice.base.toFixed(3)
          }
        // }
      }
    })
    .catch((error) => {
      //console.log(error);
    })  
  }
  async function refreshStock(reference){
    let referenceCol= reference[Object.keys(reference)[0]]
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `/cegid-api/Y2/98661025_001_PROD/api/available-quantities/v1?${ (await getBarCodes(reference)).substring(1)}`, //
      headers: { 
        'Authorization': `Bearer ${store.state.token_y2}`, 
        'Content-Type': 'application/json'
      }
    };
    axios.request(config)
    .then((response) => {
      for( let barCode in response.data){
        let articleStock={}
        for(let stock in response.data[barCode].stores){
          articleStock={...articleStock,
            [response.data[barCode].stores[stock].id]:response.data[barCode].stores[stock].physicalQty
          }
        }
        store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data[barCode].barcode].stock=articleStock
      }
    })
    .catch((error) => {
      //console.log(error);
    })  
  }
  // onMounted(() => {
  //   console.log(store.state.etablissement);
    
  //   refreshPrices(store.state.itemsEtablissemnt.etabDEPO.etabliss.includes(store.state.etablissement)?'WEDI':store.state.etablissement, new Date().toISOString().split('T')[0])
  // })


</script> -->
<template>
  <div class="container" style="margin-top: 1em;" v-if="['A'].find(el=>el==store.state.user.groupe)">
    <div class="raw">
      <div class="col-1"></div>
      <div class="col-11">
        <v-progress-linear v-if="store.state.waiting" color="antiquewhite" indeterminate></v-progress-linear>
        
        <v-row>
          <v-col cols="1" title="exporter un fichier Excel">
            <JsonToExcel  v-if="['A'].find(el=>el==store.state.user.groupe)"></JsonToExcel>
          </v-col>
          <v-col cols="1">
            <v-btn density="compact" title="Mise à jour des données" v-if="['A'].find(el=>el==store.state.user.groupe)" @click="refreshPrices(store.state.etablissement,store.state.date)" color="primary">
              <v-icon icon="mdi-refresh"  ></v-icon>
            </v-btn>   
          </v-col>
          <v-col cols="1">
            <v-btn density="compact" title="Lancer l'import dans Y2" v-if="['A'].find(el=>el==store.state.user.groupe)" @click="importExport()" color="grey">
              <v-icon icon="mdi-database-export-outline"></v-icon>
            </v-btn>   
          </v-col>
          <v-col cols="1">
            <!-- <v-speed-dial
              v-model="fab"
              location="right"
              transition="fade-transition"
            >
              <template v-slot:activator="{ props: activatorProps }">
                <v-btn
                  v-bind="activatorProps"
                  icon="mdi-filter-menu-outline"
                  density="compact"
                  color="orange"
                  rounded="1"
                  style="width: 64px;height: 24px;"
                > 
              </v-btn>
              </template> -->
              <!-- speed dial promo -->
              <!-- <v-speed-dial
                v-model="promoNested"
                location="bottom"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: promoActivatorProps }">
                  <v-btn
                    v-bind="promoActivatorProps"
                    density="compact"
                    color="orange"
                    rounded="1"
                    key="promo1"
                    style="width: 64px;height: 24px;"
                  >PROMO</v-btn>
                </template>

                <v-btn v-for="(value,index) in subTypeMap.Promo" :key="index" style="width: 64px;height: 24px;" @click="filterArticles('Promo',value)">{{ value }}</v-btn>
              </v-speed-dial> -->
              <!-- speed dial Stock -->
              <!-- <v-speed-dial
                v-model="stockNested"
                location="bottom"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: stockActivatorProps }">
                  <v-btn
                    v-bind="stockActivatorProps"
                    density="compact"
                    color="orange"
                    rounded="1"
                    style="width: 64px;height: 24px;"
                  >STOCK</v-btn>
                </template>
                <v-btn key="stock1" style="width: 64px;height: 24px;" @click="filterArticles('stock','stock')">Stock</v-btn>
                <v-btn key="stock2" style="width: 64px;height: 24px;" @click="filterArticles('stock','sans')">Sans</v-btn>
                <v-btn key="stock3" style="width: 64px;height: 24px;" @click="filterArticles('stock',store.state.etablissement)">{{ store.state.etablissement }}</v-btn>
              </v-speed-dial> -->
              <!-- speed dial Collec -->
              <!-- <v-speed-dial
                v-model="collecNested"
                location="bottom"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: collecActivatorProps }">
                  <v-btn
                    v-bind="collecActivatorProps"
                    density="compact"
                    
                    rounded="1"
                    style="width: 64px;height: 24px;"
                  >Collec</v-btn>
                </template>
                <v-btn v-for="value in subTypeMap.Collec"  style="width: 64px;height: 24px;" @click="filterArticles('collection',value)">{{ value }}</v-btn>
              </v-speed-dial> -->
              <!-- speed dial Couleur -->
              <!-- <v-speed-dial
                v-model="colorNested"
                location="bottom"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: colorActivatorProps }">
                  <v-btn
                    v-bind="colorActivatorProps"
                    density="compact"
                    
                    rounded="1"
                    style="width: 64px;height: 24px;"
                  >Couleur</v-btn>
                </template>
                <v-btn v-for="value in subTypeMap.Couleur"  style="width: 64px;height: 24px;" @click="filterArticles('code_couleur',value)">{{ value }}</v-btn>
              </v-speed-dial> -->
              <!-- speed dial Taille -->
              <!-- <v-speed-dial
                v-model="tailleNested"
                location="bottom"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: tailleActivatorProps }">
                  <v-btn
                    v-bind="tailleActivatorProps"
                    density="compact"
                    
                    rounded="1"
                    style="width: 64px;height: 24px;"
                  >Taille</v-btn>
                </template>
                <v-btn v-for="value in subTypeMap.Taille"  style="width: 64px;height: 24px;" @click="filterArticles('taille',value)">{{ value }}</v-btn>
              </v-speed-dial> -->
            <!-- </v-speed-dial> -->
            



            <!-- <v-speed-dial
              v-model="fab"
              location="right"
              transition="fade-transition"
            >
              <template v-slot:activator="{ props: activatorProps }">
                <v-btn
                  v-bind="activatorProps"
                  icon="mdi-filter-menu-outline"
                  density="compact"
                  color="orange"
                  rounded="1"
                  style="width: 64px; height: 24px;"
                ></v-btn>
              </template>

              <v-menu
                v-for="group in filterGroups"
                :key="group.key"
                location="start"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: groupActivatorProps }">
                  <v-btn
                    v-bind="groupActivatorProps"
                    density="compact"
                    :color="group.color || undefined"
                    rounded="1"
                    style="width: 64px; height: 24px;"
                  >{{ group.label }}</v-btn>
                </template>

                <v-list density="compact">
                  <v-list-item
                    v-for="item in group.items"
                    :key="item.value"
                    style="min-height: 24px;"
                    @click="filterArticles(item.field, item.value)"
                  >
                    <v-list-item-title style="font-size: 12px;">{{ item.label }}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </v-speed-dial> -->

            <!-- <v-speed-dial
              v-model="fab"
              location="top end"
              transition="slide-y-reverse-transition"
            >
              <template v-slot:activator="{ props: activatorProps }">
                <v-fab
                  v-bind="activatorProps"
                  icon="mdi-menu"
                  color="primary"
                ></v-fab>
              </template>

              <v-btn key="1" icon="mdi-pencil" color="success"></v-btn>

              - Speed dial imbriqué 
              <v-speed-dial
                v-model="fabNested"
                location="left"
                transition="slide-x-reverse-transition"
              >
                <template v-slot:activator="{ props: nestedActivatorProps }">
                  <v-fab
                    v-bind="nestedActivatorProps"
                    icon="mdi-dots-horizontal"
                    color="secondary"
                    size="small"
                  ></v-fab>
                </template>

                <v-btn key="n1" icon="mdi-share" color="info"></v-btn>
                <v-btn key="n2" icon="mdi-link" color="warning"></v-btn>
              </v-speed-dial>

              <v-btn key="2" icon="mdi-delete" color="error"></v-btn>
            </v-speed-dial> -->

          </v-col>
          
          <!-- Contrôles de pagination -->
          
        </v-row>

        <!-- Message de chargement -->
        <div v-if="!hasData && !store.state.waiting" class="text-center pa-4">
          <v-alert type="info">Aucune donnée disponible</v-alert>
        </div>

        <!-- Affichage paginé -->
        <div v-if="hasData">
          <div v-for="(marqueData, marqueKey) in paginatedArticles" :key="marqueKey">
            <div v-for="(themeData, themeKey) in marqueData" :key="themeKey">
              <h4 style="color:grey"> 
                {{ getThemeInfo(themeData).marque }} 
                | {{ getThemeInfo(themeData).theme }} 
              </h4> 
              <Theme :theme="themeData"></Theme>
              <br>
              <br>
            </div>
          </div>

          <!-- Composant de pagination -->
          <v-divider ></v-divider>
          <v-row   v-if="totalPages > 1">
            <v-col cols="auto" v-if="hasData">
              <!-- <v-select
                v-model="itemsPerPage"
                :items="[100, 200, 300, 400, 500]"
                label="Articles par page"
                density="compact"
                variant="outlined"
                style="width: 150px"
                hide-details
                @update:model-value="currentPage = 1"
              ></v-select> -->
              <v-speed-dial location="top center" transition="fade-transition" v-if="hasData">
                <template v-slot:activator="{ props: activatorProps }">
                  <v-fab
                    v-bind="activatorProps"
                    size="x-small"
                    icon="$vuetify"
                  >{{ itemsPerPage }}
                </v-fab>
                </template>
                
                <v-btn rounded="circle" 
                  v-for="(page,index) in [100, 200, 300, 400, 500]" :key="index"
                  @click="itemsPerPage=page">{{ page }}
                </v-btn>
              </v-speed-dial>
            </v-col>
            <v-col cols="auto">
              <v-pagination style="margin-top: -10px;"
                v-model="currentPage"
                :length="totalPages"
                :total-visible="7"
                rounded="circle"
                size="small"
                @update:model-value="scrollToTop"
              ></v-pagination>
            </v-col>
            <v-col cols="auto">
              <v-chip class="ml-2" size="small">

                {{ startIndex + 1 }} - {{ endIndex }} sur {{ totalItems }} articles
              </v-chip>
            </v-col>
          </v-row>
        </div>
      </div>
    </div>
  </div>

  <v-dialog v-model="progressDialog" width="auto">
    <v-progress-circular :model-value="cpt" :rotate="360" :size="100" :width="15" color="danger">
      <template v-slot:default>{{ cpt }} %</template>
    </v-progress-circular>
  </v-dialog>

  <div class="text-center pa-4">
    <v-dialog v-model="importDialog" width="600">
      <v-card title="Import Exopéra" width="600">
        <v-card-text>
          <h6>Les modifications de prix seront importés dans Exopéra à {{ getNextHalfHour() }}.</h6>
        </v-card-text>
        <template v-slot:actions>
          <v-btn class="ms-auto" text="Ok" @click="importDialog = false"></v-btn>
        </template>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import Theme from './Theme.vue';
import axios from 'axios'
import { onMounted, ref, computed } from 'vue'
import store from './store'
import JsonToExcel from './JsonToExcel.vue';

let progressDialog = ref(false)
let cpt = ref(0)
let importDialog = ref(false)
// Variables de pagination
let currentPage = ref(1)
let itemsPerPage = ref(100)


const fab = ref(false)
const promoNested = ref(false)
const stockNested = ref(false)
const collecNested = ref(false)
const colorNested = ref(false)
const tailleNested = ref(false)

const openDial = ref(null)

const filterGroups = computed(() => [
  {
    key: 'promo',
    label: 'PROMO',
    color: 'orange',
    items: (subTypeMap.Promo || []).map(v => ({ label: v, value: v, field: 'Promo' })),
  },
  {
    key: 'stock',
    label: 'STOCK',
    color: 'orange',
    items: [
      { label: 'Stock', value: 'stock', field: 'stock' },
      { label: 'Sans', value: 'sans', field: 'stock' },
      { label: store.state.etablissement, value: store.state.etablissement, field: 'stock' },
    ],
  },
  {
    key: 'collec',
    label: 'Collec',
    items: (subTypeMap.Collec || []).map(v => ({ label: v, value: v, field: 'collection' })),
  },
  {
    key: 'couleur',
    label: 'Couleur',
    items: (subTypeMap.Couleur || []).map(v => ({ label: v, value: v, field: 'code_couleur' })),
  },
  {
    key: 'taille',
    label: 'Taille',
    items: (subTypeMap.Taille || []).map(v => ({ label: v, value: v, field: 'taille' })),
  },
])

function filterArticles(field, value) {
  // ta logique existante
  openDial.value = null // referme le sous-menu après sélection
}


// Mapping des sous-types
const subTypeMap = {
  'Promo': ['SANS','SOLD1', 'SOLD2', 'SOLVP'],
  'Stock': ['Stock'],
  'Collec': ['E25', 'E26'],
  'Couleur': ['001', '002', '003'],
  'Taille': ['35', '36', '37', '38', '39', '40']
}



// const filterArticles = (value) => {
//   console.log('Filtrer par:', value)
//   // Votre logique de filtrage
//   // Réinitialiser après filtrage
//   selectedMainType.value = null
// }
// Vérifier si les données existent
const hasData = computed(() => {
  return store.state.articles && 
         typeof store.state.articles === 'object' && 
         Object.keys(store.state.articles).length > 0
})

// Convertir l'objet en tableau plat pour la pagination
const flattenedThemes = computed(() => {
  const items = []
  
  if (!hasData.value) return items
  
  try {
    // Parcourir l'objet articles
    for (const marqueKey in store.state.articles) {
      const marque = store.state.articles[marqueKey]
      if (marque && typeof marque === 'object') {
        for (const themeKey in marque) {
          const theme = marque[themeKey]
          if (theme && typeof theme === 'object') {
            for (const refKey in theme) {
              const reference = theme[refKey]
              if (reference && typeof reference === 'object') {
                for (const barcodeKey in reference) {
                  const article = reference[barcodeKey]
                  if (article) {
                    items.push({
                      marqueKey,
                      themeKey,
                      refKey,
                      barcodeKey,
                      data: article
                    })
                  }
                }
              }
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('Erreur lors de l\'aplatissement:', error)
  }
  
  return items
})

// Calculs de pagination
const totalItems = computed(() => flattenedThemes.value.length)
const totalPages = computed(() => Math.max(1, Math.ceil(totalItems.value / itemsPerPage.value)))
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value)
const endIndex = computed(() => Math.min(startIndex.value + itemsPerPage.value, totalItems.value))

// Éléments paginés (reconstruit la structure originale)
const paginatedArticles = computed(() => {
  if (!hasData.value || totalItems.value === 0) return {}
  
  const paginatedItems = flattenedThemes.value.slice(startIndex.value, endIndex.value)
  
  // Reconstruire la structure originale
  const result = {}
  
  for (const item of paginatedItems) {
    if (!result[item.marqueKey]) {
      result[item.marqueKey] = {}
    }
    if (!result[item.marqueKey][item.themeKey]) {
      result[item.marqueKey][item.themeKey] = {}
    }
    if (!result[item.marqueKey][item.themeKey][item.refKey]) {
      result[item.marqueKey][item.themeKey][item.refKey] = {}
    }
    result[item.marqueKey][item.themeKey][item.refKey][item.barcodeKey] = item.data
  }
  
  return result
})

// Fonction utilitaire pour extraire les infos d'un thème
const getThemeInfo = (themeData) => {
  try {
    if (!themeData) return { MARQUE: 'N/A', THEME: 'N/A' }
    // Prendre le premier article du thème pour obtenir les infos
    const firstRef = Object.values(themeData)[0]
    if (!firstRef) return { MARQUE: 'N/A', THEME: 'N/A' }
    const firstArticle = Object.values(firstRef)[0]
    if (!firstArticle) return { MARQUE: 'N/A', THEME: 'N/A' }
    return firstArticle
  } catch (error) {
    console.error('Erreur getThemeInfo:', error)
    return { MARQUE: 'N/A', THEME: 'N/A' }
  }
}

// Scroller en haut
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
async function filterArticles2(type,value){
  try {
    for (const marqueKey in store.state.articles) {
      for (const themeKey in store.state.articles[marqueKey]) {
        for (const refKey in store.state.articles[marqueKey][themeKey]) {
          for (const barKey in store.state.articles[marqueKey][themeKey][refKey]) {
            if(type=='promo'&&value=='sans'&&store.state.articles[marqueKey][themeKey][refKey][barKey].type_promo==''){
              delete store.state.articles[marqueKey][themeKey][refKey][barKey]
            }else 
            if(type=='promo'&&store.state.articles[marqueKey][themeKey][refKey][barKey].type_promo!=value){
              delete store.state.articles[marqueKey][themeKey][refKey][barKey]
            }else
            if(type=='stock'&&value=='sans'&&Object.values(store.state.articles[marqueKey][themeKey][refKey][barKey].stock).reduce((total, quantity) => total + quantity, 0)>0){
              console.log('test');
              
              delete store.state.articles[marqueKey][themeKey][refKey][barKey]
            }else
            if(type=='stock'&&value=='stock'&&Object.values(store.state.articles[marqueKey][themeKey][refKey][barKey].stock).reduce((total, quantity) => total + quantity, 0)<=0){
              delete store.state.articles[marqueKey][themeKey][refKey][barKey]
            }else
            if(type=='stock'&&(!store.state.articles[marqueKey][themeKey][refKey][barKey].stock[value]||store.state.articles[marqueKey][themeKey][refKey][barKey].stock[value]<=0)){
              delete store.state.articles[marqueKey][themeKey][refKey][barKey]
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('Erreur de calcul du max:', error);
  }
}
async function importExport() {
  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://my.edisac.com/api/scheduledTasksY2',
    headers: { 
      'Content-Type': 'application/json'
    },
    data: {
      first: 2265,
      second: 24551,
      third: 3389,
      user: store.state.user
    }
  }

  return axios.request(config)
    .then((response) => { 
      if(response.data.statut == 'ok') {
        importDialog.value = true
      }
    })
    .catch((error) => {
      console.log(error);
    });
}

function getNextHalfHour(dateInput = new Date()) {
  const date = new Date(dateInput);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  
  if (minutes >= 30) {
    hours = (hours + 1) % 24;
  }
  
  const formattedHours = hours.toString().padStart(2, '0');
  return `${formattedHours}h30`;
}

async function refreshPrices(etablissement, date) {
  if (!hasData.value) {
    console.warn('Pas de données à rafraîchir');
    return;
  }
  
  progressDialog.value = true
  
  // Calculer le nombre total d'articles
  let max = 0
  try {
    for (const marqueKey in store.state.articles) {
      for (const themeKey in store.state.articles[marqueKey]) {
        for (const refKey in store.state.articles[marqueKey][themeKey]) {
          max += Object.keys(store.state.articles[marqueKey][themeKey][refKey]).length
        }
      }
    }
  } catch (error) {
    console.error('Erreur de calcul du max:', error);
  }
  
  let i = 0            
  for (const marqueKey in store.state.articles) {
    for (const themeKey in store.state.articles[marqueKey]) {
      for (const refKey in store.state.articles[marqueKey][themeKey]) {
        for (const barcodeKey in store.state.articles[marqueKey][themeKey][refKey]) {
          cpt.value = Number((100 * (i / max)).toFixed(2))
          const reference = {}
          reference[refKey] = store.state.articles[marqueKey][themeKey][refKey][barcodeKey]
          await refreshPrice(reference, etablissement, date)
          await refreshStock(reference)
          i++
        }
      }
    }
  }
  progressDialog.value = false
}
const fabNested=ref(false)
async function getBarCodes(reference) {
  let barCodes = ''
  const refKey = Object.keys(reference)[0]
  if (refKey && reference[refKey]?.codebarre) {
    barCodes = `&barcodes=${reference[refKey].codebarre}`
  }
  return barCodes
}

async function refreshPrice(reference, etablissement, date) {
  if (!reference) return
  
  const referenceCol = reference[Object.keys(reference)[0]]
  if (!referenceCol) return
  
  let config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement}/selling-prices/v1?taxExcluded=false&date=${date}${await getBarCodes(reference)}`,
    headers: { 
      'Authorization': `Bearer ${store.state.token_y2}`, 
      'Content-Type': 'application/json'
    }
  };
  
  axios.request(config)
    .then((response) => {
      if (!response.data?.prices) return
      
      for(let price in response.data.prices) {
        const priceData = response.data.prices[price]
        if (!priceData) continue
        
        if(priceData.unitPrice?.base != priceData.unitPrice?.current) {
          referenceCol.prix_promo = priceData.unitPrice.current.toFixed(1)
          referenceCol.type_promo = priceData.periodId
          referenceCol.vte_euro = priceData.unitPrice.base.toFixed(3)
        } else {
          referenceCol.prix_promo = 0
          referenceCol.type_promo = ''
          referenceCol.vte_euro = priceData.unitPrice.base.toFixed(3)
        }
      }
    })
    .catch((error) => {
      console.log(error);
    })  
}

async function refreshStock(reference) {
  if (!reference) return
  
  const referenceCol = reference[Object.keys(reference)[0]]
  if (!referenceCol) return
  
  let config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: `/cegid-api/Y2/98661025_001_PROD/api/available-quantities/v1?${(await getBarCodes(reference)).substring(1)}`,
    headers: { 
      'Authorization': `Bearer ${store.state.token_y2}`, 
      'Content-Type': 'application/json'
    }
  };
  
  axios.request(config)
    .then((response) => {
      if (!response.data) return
      
      for(let barCode in response.data) {
        let articleStock = {}
        for(let stock in response.data[barCode]?.stores) {
          articleStock = {
            ...articleStock,
            [response.data[barCode].stores[stock].id]: response.data[barCode].stores[stock].physicalQty
          }
        }
        referenceCol.stock = articleStock
      }
    })
    .catch((error) => {
      console.log(error);
    })  
}
</script>