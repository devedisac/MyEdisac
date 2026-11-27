<template>
  <div >
    <v-layout class="rounded rounded-md" >
        <v-navigation-drawer v-if="navBar&&store.state.user.token" >

          
          <RechercheArticles></RechercheArticles>
      </v-navigation-drawer>
      <v-app-bar v-if="store.state.user.token">
        <v-btn icon="$vuetify" @click="navBar=!navBar"></v-btn>
        <v-tabs
          > 
            <v-tab v-if="['A','B'].find(el=>el==store.state.user.groupe)" text="Catalogue" value="Edisac" @click="goTo('/edisac')"></v-tab>
            <v-tab v-if="['D'].find(el=>el==store.state.user.groupe)" text="Edisac" value="Edisac" @click="goTo('/edisac')"></v-tab>
            <v-tab v-if="['A','B'].find(el=>el==store.state.user.groupe)" text="Fripe" value="Fripe" @click="goTo('/fripe')"></v-tab>
            <v-tab v-if="['A','B','C','D'].find(el=>el==store.state.user.groupe)" text="Reception" value="Reception" @click="goTo('/reception')"></v-tab>
            <v-tab v-if="['A','B','D'].find(el=>el==store.state.user.groupe)" text="Validation" value="Validation" @click="goTo('/validation')"></v-tab>
            <v-tab v-if="['A','N','D','AGENT'].find(el=>el==store.state.user.groupe)" text="Negoce" value="Negoce" @click="goTo('/negoce')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="Frep" value="Frep" @click="goTo('/frep')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="Import" value="Import" @click="goTo('/import')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="Importxt" value="Importxt" @click="goTo('/importxt')"></v-tab>
            <v-tab v-if="['A','B'].find(el=>el==store.state.user.groupe)" text="Achat" value="achat" @click="goTo('/achat')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="CRM" value="Stats" @click="goTo('/crm')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="Classification" value="Classification" @click="goTo('/classification')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="Inventaire" value="Inventaire" @click="goTo('/inventaire')"></v-tab>
            <v-tab v-if="['m.benhamada'].find(el=>el==store.state.user.username)" text="Transferts" value="Transferts" @click="goTo('/transferts')"></v-tab>
            <!-- <v-tab v-if="['A'].find(el=>el==store.state.user.groupe)" text="Table" value="Table" @click="goTo('/table')"></v-tab> -->
          </v-tabs>
          <!-- <JsonToExcel></JsonToExcel> -->
          <!-- <v-btn v-if="['A','B'].find(el=>el==store.state.user.groupe)" @click="exportToExcel()" color="success" ><v-icon icon="mdi-file-excel"></v-icon></v-btn>  -->
          <logout-button/>
          
      </v-app-bar>
      <v-main class="d-flex align-center justify-center" style="min-height: 300px;">
        <RouterView/>
      </v-main>
  </v-layout>
  </div>
</template>
<script setup>
import RechercheArticles from './RechercheArticles.vue';
import axios from 'axios'
import { onBeforeMount, onMounted, onUpdated, ref, watch } from 'vue'
import store from './store'
import router from './router'
import * as XLSX from 'xlsx';
import LogoutButton from '@/components/LogoutButton.vue'
import countries from 'i18n-iso-countries'
import fr from 'i18n-iso-countries/langs/fr.json'
import en from 'i18n-iso-countries/langs/en.json'
// Compositions Cegid chargées dès qu'un utilisateur est connecté (appel relayé par l'API Edisac)
watch(() => store.state.user?.token, (t) => { if (t) getComposition() }, { immediate: true })
countries.registerLocale(fr)
countries.registerLocale(en)
store.state.countries = Object.entries(countries.getNames('fr'))
  .map(([code, libelle]) => ({
    code: countries.alpha2ToAlpha3(code),
    libelle,                              // nom français
    label: countries.getName(code, 'en')  // nom anglais
  }))
  .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr'))
let navBar=ref(false)
// let groupe=ref(['A','',''])
const handleBeforeLogout = async () => {
  // console.log('Déconnexion en cours...')
  // Sauvegarder des données si nécessaire
}

const handleAfterLogout = async () => {
  // console.log('Déconnecté avec succès')
  // Notification ou autre action
}

const goTo=(link)=>{
  store.commit('updateComponent',router.currentRoute.value.name)
  router.replace({ path: link }) 
}
const getArticles=()=>{     
  // store.commit('updateWaiting')  
    let config = {
    method: 'get',
    headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
    },
    url: 'https://my.edisac.com/api/theme'
    };
    return   axios.request(config)
    .then((response) => {
      store.commit('addArticles',response.data)    
      // store.commit('updateWaiting')     
    })
    .catch((error) => {
    // store.commit('updateWaiting')
    // console.log(error);
    });
  }
    const exportToExcel = () => {
      // const flatData = flattenArticles(fabricant);
      // console.log(store.state.listeReceptions.data);
      const worksheet = XLSX.utils.json_to_sheet(store.state.listeReceptions.data.map(el=>el={...el,annee:(new Date(el.date)).getFullYear(),mois:(new Date(el.date)).toLocaleString('fr-FR', { month: 'long' }),mois_annee:`${(new Date(el.date)).toLocaleString('fr-FR', { month: 'long' })}_${(new Date(el.date)).getFullYear()}`}));
      
      
      const workbook = XLSX.utils.book_new();
      
      XLSX.utils.book_append_sheet(workbook, worksheet, `EXPORT_FRIPE`);

      // Télécharger le fichier
      XLSX.writeFile(workbook, `export_secondLife_${getCurrentDateYYYYMMDD()}.xlsx`);
    };
    function getCurrentDateYYYYMMDD() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Mois commence à 0
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}${month}${day}`;
    }

  const getRecherche=()=>{
        let themes=[]
        let config = {
        method: 'get',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
        },
        url: 'https://my.edisac.com/api/recherche'
        };
        return   axios.request(config)
        .then((response) => {   
        store.commit('addmarques',Object.keys(response.data).map((x) => x +" - " +response.data[x][Object.keys(response.data[x])[0]].marque));
        themes.value=[]
        for (const keys in response.data) {
            for (const key in response.data[keys]) {

              themes.push([key] +' - '+ response.data[keys][key].theme +' | '+  keys)
            }
        }
        store.commit('addThemes',themes)  
        store.commit('updateWaiting') 
        })
        .catch((error) => {
        //console.log(error);
        });
    }
    
    const getClassification=()=>{
      let rayons=[]
      let familles=[]
      let sousFamilles=[]
        let config = {
        method: 'get',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
        },
        url: 'https://my.edisac.com/api/classification'
        };
        return   axios.request(config)
        .then((response) => {
            // console.log( 'fetching classes'); 
            for (const mar in response.data) {
              for (const ray in response.data[mar]) {
                rayons.push([mar] +'|'+ [ray])
                for (const fam in response.data[mar][ray]) {
                  familles.push([mar] +'|'+ [ray]+'|'+[fam])
                  for (const sfam in response.data[mar][ray][fam]) {
                    sousFamilles.push([mar] +'|'+ [ray]+'|'+[fam]+'|'+[sfam])
                  }
                }
              }
            }
            store.commit('addRayons',rayons)
            store.commit('addFamilles',familles)
            store.commit('addSousFamilles',sousFamilles)
        })
    }
    // Classifications chargées une fois l'utilisateur connecté (la route demande un jeton)
    let classificationsChargees = false
    async function getClassifications () {
        if (!store.state.user?.token || classificationsChargees) return
        classificationsChargees = true
        waiting()
        let config = {
        method: 'get',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
        },
        url: 'https://my.edisac.com/api/classifications'
        };
        return   axios.request(config)
        .then((response) => {
          store.commit('addThemes',response.data.recherche.themesList) 
          store.commit('addmarques',response.data.recherche.marquesList) //Object.keys(response.data).map((x) => x +" - " +response.data[x][Object.keys(response.data[x])[0]].marque));
          store.commit('addRayons',response.data.classification.lists.rayons)
          store.commit('addFamilles',response.data.classification.lists.familles)
          store.commit('addSousFamilles',response.data.classification.lists.sousFamilles)
          store.commit('updateWaiting') 
        }
    ).catch((error) => {
          classificationsChargees = false
          console.error('Erreur classifications :', error)
          store.commit('updateWaiting')
        })}
    

    const waiting=()=>{
      store.commit('updateWaiting') 
    }

    const sendGlobalID=()=>{
    let data = {countId:store.state.countId}
    // console.log(data);
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://my.edisac.com/api/getID',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
    },
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    return axios.request(config)
    .then((response) => { 
        // console.log(response);
        
    })
    .catch((error) => {
    //console.log(error);
    });
  }
  async function getComposition(){
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `/cegid-api/Y2/98661025_001_PROD/api/products-statistics/v1/1/values`, //
      headers: { 
        'Content-Type': 'application/json'
      }
    };
    axios.request(config)
    .then((response) => {
      store.commit('updateComposition',response.data.values.map(el=>el=`${el.id} - ${el.description}`))
      store.commit('updateCompositions',
        response.data.values
        .map(el => ({ code: el.id, libelle: el.description }))
        .sort((a, b) => (a.libelle || '').localeCompare(b.libelle || '', 'fr', { sensitivity: 'base' }))
      )
    })
    .catch((error) => {
    })
  }
  const getTokenY2 = async () => {
    // Rien à renouveler tant que l'utilisateur n'est pas connecté
    if (!store.state.user?.token) return
    try {
      const { data } = await axios.post('https://my.edisac.com/api/y2token', {
        username: store.state.user.username
      },
      {
        headers: {
          'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
        }
      })

      // Renouvelle le jeton de l'application (le jeton Cegid reste côté serveur)
      if (data.statut === 'connected' && data.token) {
        store.commit('addUser', { ...store.state.user, token: data.token })
      }

      
    } catch (err) {
      console.error('❌ y2token', err)
    } 
  }
  // Renouvellement toutes les 50 minutes : le jeton de l'application expire au bout d'une heure
  setInterval(() => {
    getTokenY2();
  }, 50 * 60 * 1000);

  watch(() => store.state.user?.token, () => getClassifications())
  onMounted(async () => {
    getClassifications()
  })

</script>