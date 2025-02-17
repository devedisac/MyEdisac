<template>
  
  <div class="row">
    <div class="col-1">
      <NavigationDrawer></NavigationDrawer>
    </div>

    <div class="col-2" style="border-right: 0.1em;border-color:lightgrey ;">
      <Recherche></Recherche>
    </div>
    <div class="col-9">
      <div class="container">
        <Produits ></Produits>
      </div>
      
    </div>
  </div>
</template>
<script setup>
import Recherche from './Recherche.vue';
import NavigationDrawer from './NavigationDrawer.vue';
import Produits from './Produits.vue';
import axios from 'axios'
import {onMounted, ref} from 'vue'
import store from './store'

const colTitle= ref({
  'col1':{lib:'Taille',code:'TAILLE'},
  'col2':{lib:'Prix',code:'VTE_EURO'},
  'col3':{lib:'Promo',code:'PRIX_PROMO'},
  'col4':{lib:'Remise',code:'%'},
  'col5':{lib:'Collection',code:'COLLECTION'}})

 function getArticles(){     
  store.commit('updateWaiting')  
    let config = {
    method: 'get',
    url: 'http://192.0.1.138:8090/api/theme'
    };
    return   axios.request(config)
    .then((response) => {
      store.commit('addArticles',response.data)    
      store.commit('updateWaiting')     
    })
    .catch((error) => {
    store.commit('updateWaiting')
    console.log(error);
    });
  }

onMounted(() => {
    getArticles()
  })
</script>