<template>
  
    <v-card
      title="Formulaire"
      flat
      v-if="store.state.user.token&&groupe.find(g=>g==store.state.user.groupe)"
    > 
    <v-progress-linear  v-if="store.state.waiting"  color="antiquewhite" indeterminate></v-progress-linear>

      <DialogCodeArticle  :terminer></DialogCodeArticle>
      <!-- <v-data-table
        :headers="headers"
        :items="store.state.articlesFripe"
        :search="search"
      ></v-data-table> -->
      <v-table height="600">
    <thead>
        <tr >
            <th>Action</th>
            <th v-for="item in headers"
            :key="item.name">{{ item.title }}
            </th>
        </tr>
     </thead>
     <tbody>
      <tr
        v-for="item in store.state.articlesFripe.sort((a, b) => a.marque - b.marque)"
                :key="item"
      >
        <td>
            <v-btn-group :disabled="terminer"
            color="#b2d7ef"
            density="comfortable">
            <v-icon icon="$error" size="small" color="error" @click="deleteDialog=true;supprimer(item)"></v-icon><span> </span>
            <v-icon icon="$info" size="small" color="warning" @click="editDialog=true;modifierPopUp(item)"></v-icon>
            <v-icon icon="$success" size="small" color="success" @click="duppliquer(item)"></v-icon>
            </v-btn-group>
        
        </td>
        <td>SecondLife</td>
        <td>Coralie</td>
        <td>{{ item.marque }}</td> 
        <td>{{ item.theme }}</td>
        <td>{{ item.refFourn }}</td>
        <td>{{ item.nomProduit }}</td>
        <td>{{ item.composition }}</td>
        <td>€<input type="text" :value="item.prixPublicTTC" size="2" @change="modifier($event.target.value,item.id,'prixPublicTTC')"> </td>
        <td>{{ item.sousFamille }}</td>
        <td>
          <select @change="modifier($event.target.value,item.id,'libCouleur')"> 
              <option > {{ item.libCouleur }}
              </option>
              <option v-for="el in itemsColor" :style="getColor(el)">{{ el }}
              </option>
          </select>
        </td>
        <td>€<input type="text" :value="item.prixAchatHT" size="4" @change="modifier($event.target.value,item.id,'prixAchatHT')"> </td>
        <td><input type="text" :value="item.qteCommande" size="4" @change="modifier($event.target.value,item.id,'qteCommande')"> </td>
        <td>{{ item.poidnet }}</td>
        <td>{{ item.dimensions }}</td>
        <td>{{ item.litrage }}</td>
        <td>{{ item.codeFournisseur }}</td>
        <td>{{ item.remarque }}</td>
        <td  size="2">€ {{ item.totalBrut }}</td>
        <td  size="2">{{ item.coefBrut }}</td>
        <td  size="2">€ {{ item.totalPVpublic }}</td>
      </tr>
      <tr>
        <td><h6>Total</h6> </td>
        <td v-for="i in 17"
            :key="i">
        </td>
        <td><h6>€ {{sum(store.state.articlesFripe,"totalBrut")}}</h6></td>
        <td><h6>{{sum(store.state.articlesFripe,"totalBrut")!=0?(sum(store.state.articlesFripe,"totalPVpublic")/sum(store.state.articlesFripe,"totalBrut")).toFixed(2):0}}</h6></td>
        <td><h6>€ {{sum(store.state.articlesFripe,"totalPVpublic")}}</h6></td>
      </tr>
    </tbody>
    </v-table>
    <!-- <v-btn @click="validerArticles()" color="success" style="margin-bottom: 5em;">
      Valider 
    </v-btn> -->
    <div class="text-center pa-4">
      <v-btn @click="validerArticles();terminer=true;dialogFinale=true" color="success" :disabled="terminer" >
      Valider 
      </v-btn>

      <v-dialog
          v-model="dialogFinale"
          width="auto"
      >
          <v-card
          max-width="400"
          prepend-icon="mdi-update"
          :text="`La reception numéro: ${store.state.numeroBon} a été créé correctement. Elle est encours de traitement auprès de notre service d'expertise`"
          title="Vérification en cours"
          >
          <template v-slot:actions>
              <v-btn
              class="ms-auto"
              text="Ok"
              @click="dialogFinale = false"
              ></v-btn>
          </template>
          </v-card>
      </v-dialog>
    </div>
    <v-btn @click="NouvelleReception();"  color="warning" style="display:block;margin: auto;">
        Nouvelle Reception
    </v-btn>
    </v-card>
    <Supprimer v-model="deleteDialog" :itemtoDelete></Supprimer>
    <EditRows v-model="editDialog" :itemtoEdit></EditRows> 
  </template>
<script setup>
import store from './store'
import DialogCodeArticle from './DialogCodeArticle.vue'
import Supprimer from './Supprimer.vue'
import axios from 'axios'
// import vstore from './vstore.js'

import { ref, watch,onMounted , computed} from 'vue'
import EditRows from './EditRows.vue'

let groupe=ref(['A','B'])
let dialogFinale=ref(false)
let itemtoDelete=ref()
let itemsColor=store.state.itemColors
let itemtoEdit=ref()
const supprimer=(item)=>{
    itemtoDelete=item
}
const modifierPopUp=(item)=>{
    itemtoEdit=item
}
let sum=(object,value)=>{
  let sum=0
  for(let key in object){
    sum=sum+(object[key][value]?Number(object[key][value]):0)
  } 
  return sum
 }
const getColor=(item)=>{
  switch(item.substring(0,2)){
    case 'AA': return { 'color':'white', 'background-color':'black'}
      break
      case 'AB': return { 'color':'white','background-color':'blue'}
      break
      case 'AC': return {'background-color':'grey'}
      break
      case 'AD': return {}
      break
      case 'AE': return {'background-color':'white'}
      break
      case 'AF': return {'background-color':'beige'}
      break
      case 'AG': return {'background-color':'#483C32'}
      break
      case 'AH': return {'background-color':'#C19A6B'}
      break
      case 'AI': return {'background-color':'brown'}
      break
      case 'AJ': return {'color':'white','background-color':'red'}
      break
      case 'AK': return {'background-color':'orange'}
      break
      case 'AL': return {'background-color':'pink'}
      break
      case 'AM': return {'color':'white','background-color':'purple'}
      break

  }
  'AA-BLACK',	'AB-BLUE',	'AC-GREY',	'AD-MULTICOLOR',	'AE-WHITE',	'AF-BEIGE',	'AG-TAUPE',	'AH-CAMEL',	'AI-BROWN',	'AJ-RED',	'AK-ORANGE',	'AL-PINK',	'AM-PURPLE'
}

let deleteDialog=ref(false)
let terminer=ref(false)
let editDialog=ref(false)
    let headers=ref([
    { key: 'pole', title: 'PÔLE' },
    { key: 'acheteur', title: 'ACHETEUR' },
    { key: 'marque',title: 'MARQUE'},
    { key: 'theme', title: 'THEME' },
    { key: 'refFourn', title: 'REF_FOURN' },
    { key: 'nomProduit', title: 'NOM_PRODUIT' },
    { key: 'composition', title: 'COMPOSITION' },
    { key: 'prixPublicTTC', title: 'PRIX_PUBLIC_TTC' },
    { key: 'sousFamille', title: 'SOUS_FAMILLE' },
    { key: 'libCouleur', title: 'LIB_COULEUR' },
    { key: 'prixAchatHT', title: 'PRIX_ACHAT_HT' },
    { key: 'qteCommande', title: 'QTE_COMMANDE' },
    { key: 'poidnet', title: 'POIDNET_Kg' },
    { key: 'dimensions', title: 'DIMENSIONS_L*H*P' },
    { key: 'litrage', title: 'LITRAGE' },
    { key: 'codeFournisseur', title: 'CODE_FOURNISSEUR' },
    { key: 'remarque', title: 'REMARQUE_ACHETEUR' },
    { key: 'totalBrut', title: 'TOTAL_BRUT' },
    { key: 'coefBrut', title: 'COEF_BRUT' },
    { key: 'totalPVpublic', title: 'TOTAL_PVPUBLIC' },  
    ]) 

    const duppliquer=(item)=>{
        store.commit('addRowArticle',{...item,id:'FRI-'+(store.state.countId++).toString().padStart(8,"0")})
    }
    const modifier=(value,id,champs)=>{
        store.commit('editRowArticle',{'value':value,'id':id,'champs':champs})
    }
  const NouvelleReception=()=>{
    terminer.value=false


    store.commit('addClient',[]) 
    store.commit('deleteArticles')
  }
    
  async  function validerArticles(){
    console.log('test');
    // console.log(vstore);
    // vstore.num=4
    // console.log(vstore);
    await getNumBon()
    console.log('test2');
    let data ={ 
      title:'DEPO-'+store.state.numeroBon,
      reception:{etablissement:'DEPO',vendeur:'',numeroBon:store.state.numeroBon,etat:'encours',informations:''},
      client:{
              "tiers":"DEPO",
              "firstname":'',
              "lastname":'',
              "email":'',
              "telephone":'',
              "telex":'',
              "adesse":'',
              "codePostal":'',
              "ville":'',
              "pays":'',
              "sexe":'',
              "choixReprise":''
          },
      articles:store.state.articlesFripe,
      photos:{
        signature:'',
        photos:''
      }
    }
    // console.log(data);
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://my.edisac.com:8282/apimyedisac/receptions',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    sendNumBon()
    return axios.request(config)
    .then((response) => { 
        // console.log(response);
        
    })
    .catch((error) => {
    console.log(error);
    });
 }
 function getNumBon(){  
    let url=    `http://my.edisac.com:8282/apimyedisac/numbon`
    // console.log(url)
    let config = {
    method: 'get',
    url: url
    };
    return   axios.request(config)
    .then((response) => {
        store.commit('addNumBon',response.data)
        sendNumBon()
    })
    .catch((error) => {
    console.log(error);
    });
}

const sendNumBon=()=>{
    
    let data = {numbon:store.state.numeroBon+1}
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://my.edisac.com:8282/apimyedisac/numbon',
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
    console.log(error);
    });
  }


    
    onMounted(() => {

  
    })

</script>