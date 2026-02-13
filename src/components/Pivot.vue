<template>
  <v-data-table
    :group-by="groupBy"
    :headers="headers"
    :items="desserts"
    :sort-by="sortBy"
    item-value="name"
  ></v-data-table>
</template>

<script setup>
//   import { ref } from 'vue'
    import { reactive, onMounted, ref, computed, watch, toRaw, onUnmounted } from 'vue'
    import axios from 'axios'

    const sortBy = ref([{ key: 'name', order: 'asc' }])
    const groupBy = ref([{ key: 'category', order: 'asc' }, { key: 'status', order: 'asc' }])

    const headers = [
        { key: 'data-table-group', title: 'Category' },
        {
        title: 'Dessert (100g serving)',
        align: 'start',
        key: 'name',
        groupable: false,
        },
        { title: 'Dairy', key: 'dairy', align: 'end' },
    ]
    const desserts = [
    {
      name: 'Frozen Yogurt',
      category: 'Ice cream',
      status: 'Available',
      dairy: 'Yes',
    },
    {
      name: 'Ice cream sandwich',
      category: 'Ice cream',
      status: 'Available',
      dairy: 'Yes',
    },
    {
      name: 'Eclair',
      category: 'Cookie',
      status: 'Out of stock',
      dairy: 'Yes',
    },
    {
      name: 'Cupcake',
      category: 'Pastry',
      status: 'Out of stock',
      dairy: 'Yes',
    },
    {
      name: 'Gingerbread',
      category: 'Cookie',
      status: 'Available',
      dairy: 'No',
    },
    {
      name: 'Jelly bean',
      category: 'Candy',
      status: 'Available',
      dairy: 'No',
    },
    {
      name: 'Lollipop',
      category: 'Candy',
      status: 'Out of stock',
      dairy: 'No',
    },
    {
      name: 'Honeycomb',
      category: 'Toffee',
      status: 'Out of stock',
      dairy: 'No',
    },
    {
      name: 'Donut',
      category: 'Pastry',
      dairy: 'Yes',
      status: 'Available',
    },
    {
      name: 'KitKat',
      category: 'Candy',
      dairy: 'Yes',
      status: 'Available',
    },
  ]

    // const sortBy = ref([{ key: 't_libelle', order: 'asc' }])
    // const groupBy = ref([{ key: 'gp_tiers', order: 'asc' }, { key: 't_etablissement', order: 'asc' }])
    // const headers = [
    // { key: 'data-table-group', title: 'gp_tiers' },
    // // { title: 'Libelle', align: 'start', key: 't_libelle',groupable: false },
    // // { title: 'Nom', key: 't_libelle' ,groupable: false },
    // // { title: 'Prénom', align: 'end', key: 't_prenom' },
    // // { title: 'Genre', align: 'end', key: 't_sexe'},
    // // { title: 'Age', align: 'end', key: 't_anneenaissance' },
    // // { title: 'email', align: 'end', key: 't_telephone' },
    // // { title: 'email', align: 'end', key: 't_email' },
    // // { title: 'code Postal', align: 'end', key: 't_codepostal' },
    // // { title: 'Ratach', align: 'end', key: 't_etablissement' },
    // // { title: 'Nb.pass', align: 'end', key: 'nbrpassages'},
    // // { title: 'D.Création', align: 'end', key: 't_datecreation' },
    // // { title: 'D.Modif', align: 'end', key: 't_datemodif' },
    // // { title: 'Prem.ACHAT', align: 'end', key: 'premiere_vente_global' },
    // // { title: 'Dern.Achat', align: 'end', key: 'derniere_vente_global' },
    // // { title: 'Nbre', align: 'end', key: 'nb_ventes_global' },
    // // { title: 'Qte', align: 'end', key: 'total_qtestock_global' },
    // { title: 'TOT TTC', align: 'end', key: 'total_ttc_global', align: 'end'  }
    // ]

    
    //    const headers = [
    //     { key: 'data-table-group', title: 'Category' },
    //     {
    //       title: 'Dessert (100g serving)',
    //       align: 'start',
    //       key: 'name',
    //       groupable: false,
    //     },
    //     { title: 'Dairy', key: 'dairy', align: 'end' },
    //   ]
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
    url: url,
    params: params
  }

  return axios.request(config)
    .then((response) => { 
    
        statsTable.value=response.data.tiersTable
        statsTableFiltred.value=statsTable.value.slice(0, 3000)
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