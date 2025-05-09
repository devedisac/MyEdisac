<template>
    <!-- <div @click="downloadFile(test)" class="np-btn">Export to excel</div> -->
    <v-btn @click="exportDialog=true" color="success" >Excel</v-btn>
    <div class="text-center pa-4">
      <v-dialog
        v-model="exportDialog"
        width="auto"
      >
        <v-card
          max-width="400"
          prepend-icon="$error"
          :text="store.state.component=='produits'?'Vous voulez vraiment exporter les articles?':`Vous voulez vraiment exporter la réception ${store.state.numeroBon}?`"
          title="Export"
        >
          <template v-slot:actions>

            <v-card-actions>
                <v-btn
                    text="Annuler"
                    @click="exportDialog = false"
                    variant="plain"
                    color="red"
                ></v-btn>
                <v-btn
                    color="green"
                    text="Exporter"
                    @click="downloadFile()"
                    variant="plain"
                ></v-btn>
            </v-card-actions>  
          </template>
        </v-card>
      </v-dialog>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import exportFromJSON from "export-from-json";
import store from './store'
let exportDialog=ref(false)
function  downloadFile () {
    exportDialog.value = false
    store.commit('updateWaiting')
    let data=[]
    if(store.state.component=='produits'){
        
        for(let marque in store.state.articles){
            for(let theme in store.state.articles[marque]){
                for(let ref in store.state.articles[marque][theme]){
                    for(let cab in store.state.articles[marque][theme][ref]){
                        data.push({...store.state.articles[marque][theme][ref][cab],REPART:'',STOCK:'',ACHAT_EURO:''})
                    }
                }
            }
        }
        store.commit('updateWaiting')
    }else{
        data=store.state.articlesFripe
        store.commit('updateWaiting')
    }
    let date = new Date();
    let day = new Date(Date.now()).toLocaleString().split(' ')[0].split('/').reverse().join('').replace('/','');
    let hour = new Date(Date.now()).toLocaleString().split(' ')[1].split(':').join('')
    date=`${day}_${hour}`
    // data= (store.state.component=='produits'?data:store.state.articlesFripe)
    let fileName =(store.state.component=='produits'?`PRODUITS_${date}`:`FRIPE_DEPO_${store.state.numeroBon}_${date}`) ;
    let exportType = exportFromJSON.types.xls;
    if (data){ exportFromJSON({ data, fileName, exportType });}
}
</script>

<style>

.np-list {
  padding: 2px 8px;
  margin: 12px 8px;
  border: 1px solid #107fda;
  background: #ffffff;
  border-radius: 6px;
  color: #107fda;
}
.np-btn {
  padding: 2px 8px;
  margin: 12px 8px;
  border: 1px solid #107fda;
  width: 110px;
  background: #107fda;
  border-radius: 6px;
  color: #ffffff;
  cursor: pointer;
}
</style>
