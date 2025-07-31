<template>
  <div >
    <v-layout class="rounded rounded-md" >
        <v-navigation-drawer v-if="navBar&&store.state.user.token" >

          
          <Recherche></Recherche>
      </v-navigation-drawer>
      <v-app-bar v-if="store.state.user.token">
        <v-btn icon="$vuetify" @click="navBar=!navBar"></v-btn>
        <v-tabs
          >
            <v-tab v-if="['D'].find(el=>el==store.state.user.groupe)" text="Edisac" value="Edisac" @click="goTo('/edisac')"></v-tab>

            <v-tab v-if="['A','D'].find(el=>el==store.state.user.groupe)" text="Fripe" value="Fripe" @click="goTo('/fripe')"></v-tab>

            <v-tab v-if="['A','B','C','D'].find(el=>el==store.state.user.groupe)" text="Reception" value="Reception" @click="goTo('/reception')"></v-tab>

            <v-tab v-if="['A','B','D'].find(el=>el==store.state.user.groupe)" text="Validation" value="Validation" @click="goTo('/validation')"></v-tab>
          </v-tabs>
          <JsonToExcel v-if="router.currentRoute.value.name=='produits'"></JsonToExcel>
          <v-btn v-if="router.currentRoute.value.name=='produits'" color="red" ><v-icon icon="mdi-file-pdf-box"></v-icon></v-btn> 
          
      </v-app-bar>
      <v-main class="d-flex align-center justify-center" style="min-height: 300px;">
        <RouterView/>
      </v-main>
  </v-layout>
  </div>
</template>
<script setup>
import Recherche from './Recherche.vue';
import axios from 'axios'
import {onBeforeMount, onMounted, onUpdated, ref} from 'vue'
import store from './store'
import router from './router'
import JsonToExcel from './JsonToExcel.vue';
let navBar=ref(false)
// let groupe=ref(['A','',''])

const goTo=(link)=>{
  store.commit('updateComponent',router.currentRoute.value.name)
  router.replace({ path: link }) 
}
const getArticles=()=>{     
  // store.commit('updateWaiting')  
    let config = {
    method: 'get',
    url: 'http://my.edisac.com:8282/apimyedisac/theme'
    };
    return   axios.request(config)
    .then((response) => {
      store.commit('addArticles',response.data)    
      // store.commit('updateWaiting')     
    })
    .catch((error) => {
    // store.commit('updateWaiting')
    console.log(error);
    });
  }

  const getRecherche=()=>{
        let themes=[]
        // store.commit('updateWaiting')
        let config = {
        method: 'get',
        url: 'http://my.edisac.com:8282/apimyedisac/recherche'
        };
        return   axios.request(config)
        .then((response) => {
            console.log( 'fetching recherche');    
        store.commit('addMarques',Object.keys(response.data).map((x) => x +" - " +response.data[x][Object.keys(response.data[x])[0]].MARQUE));
        themes.value=[]
        for (const keys in response.data) {
            for (const key in response.data[keys]) {

              themes.push([key] +' - '+ response.data[keys][key].THEME +' | '+  keys)
            }
        }
        store.commit('addThemes',themes) 
        console.log( 'fetched');        
        store.commit('updateWaiting') 
        })
        .catch((error) => {
        console.log(error);
        });
    }
    
    const getClassification=()=>{
      let rayons=[]
      let familles=[]
      let sousFamilles=[]
        let config = {
        method: 'get',
        url: 'http://my.edisac.com:8282/apimyedisac/classification'
        };
        return   axios.request(config)
        .then((response) => {
            console.log( 'fetching classes'); 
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
            console.log( 'fetched'); 
            

        })
    }
    const waiting=()=>{
      store.commit('updateWaiting') 
    }

    const sendGlobalID=()=>{
    let data = {countId:store.state.countId}
    console.log(data);
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://my.edisac.com:8282/apimyedisac/getID',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    return axios.request(config)
    .then((response) => { 
        console.log(response);
        
    })
    .catch((error) => {
    console.log(error);
    });
  }
    

  onBeforeMount(()=>{
    waiting()
  })
  onMounted(() => {
    getRecherche()
    getClassification()
  })

</script>