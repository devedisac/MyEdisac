<template>
    <v-btn @click="exportDialog=true" color="success" ><v-icon icon="mdi-file-excel"></v-icon></v-btn> 
    <!-- <v-icon @click="exportDialog=true" color="success" icon="mdi-file-excel" class="exporter"></v-icon> -->
    <div class="text-center pa-4">
      <v-dialog
        v-model="exportDialog"
        width="auto"
      >
        <v-card
          :max-width="store.state.component=='produits'?'700':'600'"
          prepend-icon="$error"
          :text="store.state.component=='produits'?'Vous voulez vraiment exporter les articles?':`Vous voulez vraiment exporter la réception ${store.state.numeroBon}?`"
          title="EXCEL"
        >
             <v-card-actions v-if="store.state.component!='produits'">
                <v-btn
                    text="Annuler"
                    @click="exportDialog = false"
                    variant="plain"
                    color="secondary"
                ></v-btn>
                <v-btn v-if="store.state.component!='produits'"
                    color="green"
                    text="Exporter"
                    @click="downloadFile('reception')"
                    variant="plain"
                ></v-btn>
            </v-card-actions>   
          <v-tabs v-if="store.state.component=='produits'"
            v-model="tab"

          > 
            <v-tab value="one" color="green">Articles</v-tab>
            <v-tab value="two" color="red">Promo</v-tab>
            <!-- <v-tab value="three">Promo</v-tab> -->
          </v-tabs>

          <v-card-text v-if="store.state.component=='produits'">
            <v-tabs-window v-model="tab">
              <v-tabs-window-item value="one">
                <v-btn  text="Annuler"  @click="exportDialog = false"  variant="plain"  color="warning"></v-btn>
                <v-btn text="Articles" @click="downloadFile('articles');exportDialog = false" variant="plain" color="green"></v-btn>
                <v-btn text="Prix" @click="downloadFile('prix');exportDialog = false" variant="plain" color="red"></v-btn>
                <v-btn text="Répartition" @click="downloadFile('repart');exportDialog = false" variant="plain" color="info"></v-btn>
              </v-tabs-window-item>

              <v-tabs-window-item value="two">
                <v-row>
                <v-btn  text="Annuler"  @click="exportDialog = false"  variant="plain"  color="secondary"></v-btn>
                <!-- <v-autocomplete  chips  clearable small-chips  solo label="Promo" :items="itemPromos" v-model="codePromo"></v-autocomplete> -->
                 <select v-model="codePromo" width="100%">
                    <option  v-if="itemPromos.length>1" v-for="key in itemPromos">{{key}}</option>
                </select>
                <!-- <v-combobox
                  v-model="codePromo"
                  :items="itemPromos"
                  density="compact"
                  label="Promo"
                ></v-combobox> -->
                <v-text-field label="Promo %" solo v-model="promo" ></v-text-field>
                <!-- <v-combobox clearable  dense  filled  outlined  small-chips solo label="Promo" :items="itemPromos" v-model="codePromo" ></v-combobox> -->
                <v-btn  color="green" text="Exporter" @click="downloadFile('promo')" variant="plain" ></v-btn>
                </v-row>
              </v-tabs-window-item>

            </v-tabs-window>
          </v-card-text>
          <!-- </template> -->
        </v-card>
      </v-dialog>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import exportFromJSON from "export-from-json";
import store from './store'
let exportDialog=ref(false)
let tab=ref(null)
let itemPromos=ref(['PBG','OUTLET','SOLDES','PGUESS'])
let codePromo=ref()
let promo=ref()
function  downloadFile (type) {
  if(type=='articles' || type=='promo' || type=='reception'){
    exportDialog.value = false
    store.commit('updateWaiting')
    let data=[]
    let fileName=''
    let date = new Date();
    let day = new Date(Date.now()).toLocaleString().split(' ')[0].split('/').reverse().join('').replace('/','');
    let hour = new Date(Date.now()).toLocaleString().split(' ')[1].split(':').join('')
    date=`${day}_${hour}`
    if(store.state.component=='produits'){
        
        for(let marque in store.state.articles){
            for(let theme in store.state.articles[marque]){
                for(let ref in store.state.articles[marque][theme]){
                    for(let cab in store.state.articles[marque][theme][ref]){
                      if(type=='articles'){
                        data.push({...store.state.articles[marque][theme][ref][cab],repart:'',stock:'',achat_euro:''})
                        fileName=`ARTICLE_${date}_M.BENHAMADA`
                      }else if(type=='promo'){
                        data.push({...store.state.articles[marque][theme][ref][cab],	type_promo:codePromo.value, PROMO:promo.value,prix_promo:(promo.value?store.state.articles[marque][theme][ref][cab].vte_euro*(1-(promo.value*0.01)):''),repart:'',stock:'',achat_euro:''})
                        fileName=`PROMO_${store.state.articles[marque][theme][ref][cab].type_promo}_${date}_M.BENHAMADA`
                      }
                        // data.push({...store.state.articles[marque][theme][ref][cab],repart:'',stock:'',achat_euro:''})
                    }
                }
            }
        }
        store.commit('updateWaiting')
    }else{
        data=store.state.articlesFripe
        store.commit('updateWaiting')
    }
    
    // data= (store.state.component=='produits'?data:store.state.articlesFripe)
    fileName =(store.state.component=='produits'?fileName:`FRIPE_DEPO_${store.state.numeroBon}_${date}`) ;
    let exportType = exportFromJSON.types.xls;
    if (data){ exportFromJSON({ data, fileName, exportType });}
  }
    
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
