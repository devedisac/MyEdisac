<template>
    
  <v-data-table
    :headers="headers"
    :items="statsTableFiltred"
    
     density="compact"
    item-key="name"
  ></v-data-table>
</template>
<script setup>
//   import { computed } from 'vue'
import store from '@/store'
import { reactive, onMounted, ref, computed, watch, toRaw, onUnmounted } from 'vue'
import axios from 'axios'
  const headers = [
    { title: 'Cde Client', align: 'start', key: 'gp_tiers' },
    { title: 'Nom', align: 'end', key: 't_libelle' },
    { title: 'Prénom', align: 'end', key: 't_prenom' },
    { title: 'Genre', align: 'end', key: 't_sexe'},
    { title: 'Age', align: 'end', key: 't_anneenaissance' },
    { title: 'email', align: 'end', key: 't_telephone' },
    { title: 'email', align: 'end', key: 't_email' },
    { title: 'code Postal', align: 'end', key: 't_codepostal' },
    { title: 'Ratach', align: 'end', key: 't_etablissement' },
    { title: 'Nb.pass', align: 'end', key: 'nbrpassages'},
    { title: 'D.Création', align: 'end', key: 't_datecreation' },
    { title: 'D.Modif', align: 'end', key: 't_datemodif' },
    // { title: 'Etab', align: 'end', key: 'year' },
    { title: 'Prem.ACHAT', align: 'end', key: 'premiere_vente_global' },
    { title: 'Dern.Achat', align: 'end', key: 'derniere_vente_global' },
    { title: 'Nbre', align: 'end', key: 'nb_ventes_global' },
    { title: 'Qte', align: 'end', key: 'total_qtestock_global' },
    { title: 'TOT TTC', align: 'end', key: 'total_ttc_global' },
  ]

  const boats = [
    {
      name: 'Speedster',
      speed: 35,
      length: 22,
      price: 300000,
      year: 2021,
    }
  ]

  let filtreParams=ref({
        date_debut:'2025-05-01' ,
        date_fin:'2025-10-31' ,
        // date_debut_exclu: exclureDate.value?'2025-10-01':null ,
        // date_fin_exclu: exclureDate.value?'2025-10-01':null ,
        gp_tiers:[] ,
        gl_etablissement: [] ,
        code_acheteur: null ,
        codepole: null ,
        ga_libreart1: null ,
        code_theme:null ,
        ga_familleniv1: null ,
        ga_familleniv2: null ,
        ga_familleniv3: null ,
        ga_codearticle:null ,
        codebarre: null ,
        cab_secondaire: null ,
        gl_collection: null ,
        motif_remise: null,
        numTel: null,
        email: null,
        orderby: null,
        limit : 5000
})

//   const virtualBoats = computed(() => {
//     return [...Array(10000).keys()].map(i => {
//       const boat = { ...boats[i % 10] }
//       boat.name = `${boat.name} #${i}`
//       return boat
//     })
//   })

  function formatPrice (value) {
    return `$${value.toFixed(0).replace(/\d(?=(\d{3})+$)/g, '$&,')}`
  }
  let statsTableFiltred=ref([])
  let statsTable=ref([])
  async function getStats(type){
//   store.commit('updateWaiting')
    // dialogSpin.value=true
    let params = {
        ...filtreParams.value,
        filliale: null,
        codepole: filtreParams.value.codepole?filtreParams.value.codepole.map(x=>x=x.code):null  ,
        ga_libreart1: filtreParams.value.ga_libreart1?filtreParams.value.ga_libreart1.map(x=>x=x.split("-")[0].trim()):null  ,
        code_theme:filtreParams.value.code_theme?filtreParams.value.code_theme.map(x=>x=x.split("-")[0].trim()):null  ,
        ga_familleniv1: filtreParams.value.ga_familleniv1?filtreParams.value.ga_familleniv1.map(x=>x=x.split('-')[0].trim()):null  ,
        ga_familleniv2: filtreParams.value.ga_familleniv2?filtreParams.value.ga_familleniv2.map(x=>x=x.split('-')[0].trim()):null  ,
        ga_familleniv3: filtreParams.value.ga_familleniv3?filtreParams.value.ga_familleniv3.map(x=>x=x.split('-')[0].trim()):null 
    }
//   //console.log(params);
  
  let url = `https://my.edisac.com/api/statistics/${type}`
  let config = {
    method: 'get',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
    },
    url: url,
    params: params
  }

  return axios.request(config)
    .then((response) => { 
    
        statsTable.value=response.data.tiersTable
        statsTableFiltred.value=statsTable.value.slice(0, 5000)
        //console.log(statsTableFiltred.value.length);
        
    })
    .catch((error) => {
      //console.log(error)
    //   store.commit('updateWaiting')
    })
}
onMounted(() => {
    getStats('statistiques_ventes_tiers_etablissement')
})
</script>