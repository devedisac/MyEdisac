<template>
    <v-card
      title="Formulaire"
      flat
      
    >

      <DialogCodeArticle></DialogCodeArticle>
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
            <v-btn-group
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
        <td>€<input type="text" :value="item.prixPublicTTC" style="text-align: center;" size="2" @change="modifier($event.target.value,item.id,'prixPublicTTC')"> </td>
        <td>{{ item.sousFamille }}</td>
        <td>
          <select> 
              <option > {{ item.libCouleur }}
              </option>
              <option v-for="el in itemsColor">{{ el }}

              </option>
          </select>
        </td>
        <td>€<input type="text" :value="item.prixAchatHT" style="text-align: center;" size="2" @change="modifier($event.target.value,item.id,'prixAchatHT')"> </td>
        <td><input type="text" :value="item.qteCommande" style="text-align: center;" size="2" @change="modifier($event.target.value,item.id,'qteCommande')"> </td>
        <td>{{ item.poidnet }}</td>
        <td>{{ item.dimensions }}</td>
        <td>{{ item.litrage }}</td>
        <td>{{ item.codeFournisseur }}</td>
        <td>{{ item.remarque }}</td>
        <td style="text-align: center;" size="2">€ {{ item.totalBrut }}</td>
        <td style="text-align: center;" size="2">{{ item.coefBrut }}</td>
        <td style="text-align: center;" size="2">€ {{ item.totalPVpublic }}</td>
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
    </v-card>
    <Supprimer v-model="deleteDialog" :itemtoDelete></Supprimer>
     <EditRows v-model="editDialog" :itemtoEdit></EditRows> 
  </template>
<script setup>
import store from './store'
import DialogCodeArticle from './DialogCodeArticle.vue'
import Supprimer from './Supprimer.vue'

import { ref, watch,onMounted , computed} from 'vue'
import EditRows from './EditRows.vue'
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
//   console.log(object,value);
  
  for(let key in object){
    sum=sum+(object[key][value]?Number(object[key][value]):0)
  } 
  return sum
 }
let deleteDialog=ref()
let editDialog=ref()
    let headers=ref([
    { key: 'pole', title: 'PÔLE' },
    { key: 'acheteur', title: 'ACHETEUR' },
    {key: 'marque',title: 'MARQUE'},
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

    let articlesss=ref([{
            marque:  'GUESS',  theme:  'FRIPE', composition:  'CUIR',  prixPublicTTC:  '30',  sousFamille:  'SAC BANDOULIERE', libCouleur:  'BLACK', prixAchatHT:  '7', qteCommande:  '1',  poidnet:  '', dimensions:  '', litrage:  '',  codeFournisseur:  '',  remarque:  '',  totalBrut:  '7',  coefBrut:  '4.28',  totalPVpublic:  '30'   
            },
            {
                marque:  'OTHER',                theme:  'FRIPE',                composition:  'SYNTHETIQUE',                prixPublicTTC:  '10',                sousFamille:  'SAC PORTE EPAULE',               libCouleur:  'GREEN',                prixAchatHT:  '7',                qteCommande:  '1',                poidnet:  '',                dimensions:  '',
                litrage:  '',                codeFournisseur:  '',                remarque:  '',                totalBrut:  '7',               coefBrut:  '1.42',
                totalPVpublic:  '10',        
            }])
    
    const duppliquer=(item)=>{
        store.commit('addRowArticle',{...item,id:'FRI-'+(store.state.countId++).toString().padStart(8,"0")})
    }
    const modifier=(value,id,champs)=>{
        store.commit('editRowArticle',{'value':value,'id':id,'champs':champs})
    }
    




    
    onMounted(() => {

    // console.log(store.state.articlesFripe);
    
  
    })
    // watch(articlesFripe,()=>{
    //     console.log(articlesFripe);
        
    //     console.log(articlesFripe.value);
    // })
</script>