<template>
    <v-layout class="rounded rounded-md" >
        <v-container>
            <v-row>
                <v-col cols="12" md="2">
                    <v-navigation-drawer>
                        <v-card >
                            
                            <v-list>
                                <v-list-item title="Liste de réceptions" subtitle="Vuetify"></v-list-item>
                                <v-divider></v-divider>
                                <!-- <v-list-item v-for="(item, i) in store.state.listeReceptions" link :title="item.title" @click="getReception(item,i);selected=true"></v-list-item> -->
                                <v-list-item
                                    v-for="(item, i) in store.state.listeReceptions"
                                    :key="i"
                                    :value="item"
                                    color="primary"
                                    variant="plain"
                                    @click="getReception(item,i);selected=true"
                                >{{ item.title }}</v-list-item>
                            </v-list>
                        </v-card> 
                    </v-navigation-drawer>
                </v-col>
            
            
            <v-col cols="12" md="9">
                <v-main  >
                     <div >
                        <v-expansion-panels
                        v-model="panel"
                        :disabled="disabled"
                        multiple
                        :width="700"
                        >
                            <v-expansion-panel >
                                <v-expansion-panel-title color="primary">Réception</v-expansion-panel-title>
                                <v-expansion-panel-text v-if="selected">
                                    <div v-if="selected">
                                        <v-row >
                                            <v-col cols="12"  md="3">
                                                <v-text-field  v-model="reception.etablissement" label="Magasin" disabled></v-text-field> 
                                                </v-col> 
                                            <v-col cols="12"  md="3">
                                                <v-text-field v-model="reception.numeroBon" label="Numéro" disabled></v-text-field>
                                            </v-col> 
                                            <v-col cols="12" md="3">
                                                <v-combobox  v-model="reception.vendeur" label="Vendeuse/Vendeur" :items="itemsStatus"></v-combobox>
                                            </v-col> 
                                            <v-col cols="12" md="3">
                                                <v-combobox  v-model="reception.etat" label="Status" :items="itemsStatus"></v-combobox>
                                            </v-col> 
                                            <v-col cols="12"  md="3">
                                                <v-text-field v-model="reception.informations" label="Numéro" disabled></v-text-field>
                                            </v-col> 
                                            <v-card v-if="photos.signature" >
                                                <img  :src="photos.signature" class="fit-picture"></img>
                                            </v-card>
                                        </v-row>
                                    </div>
                                    
                                </v-expansion-panel-text>
                            </v-expansion-panel>

                            <v-expansion-panel>
                                <v-expansion-panel-title color="primary">Articles</v-expansion-panel-title>
                                <v-expansion-panel-text v-if="selected">
                                    <v-table v-if="selected">
                                        <thead >
                                                <tr >
                                                    <th>Action</th>
                                                    <th v-for="item in headers"
                                                        :key="item.name">{{ item.title }}
                                                    </th>
                                                </tr>
                                        </thead>
                                        <tbody v-if="selected">
                                            <tr
                                                v-for="item in articles"
                                                        :key="item"
                                            >
                                                <td>
                                                    <v-btn-group
                                                    color="#b2d7ef"
                                                    density="comfortable">
                                                    <v-icon style="margin-top: 1em;" icon="$error"  color="error" @click="deleteDialog=true;supprimer(item)" ></v-icon><span> </span>
                                                    </v-btn-group>
                                                
                                                </td>
                                                <td>{{ item.marque }}</td> 
                                                <td>{{ item.theme }}</td>
                                                <td>{{ item.grade }}</td>
                                                <td>{{ item.refFourn }}</td>
                                                <td>{{ item.composition }}</td>
                                                <td>€{{item.prixPublicTTC}} </td>
                                                <td>{{ item.famille }}</td>
                                                <td>{{ item.libCouleur }}</td>
                                                <td>€{{ item.prixAchatHT }}</td>
                                                <td><input type="text"  :value="item.qteCommande" style="text-align: center;" size="2" @change="modifier($event.target.value,item.id,'qteCommande')"> </td>
                                                <td><ul ><li v-for="el in item.accessoires">{{ el }}</li></ul></td>
                                                <td>{{ item.poidnet }}</td>
                                                <td>{{ item.dimensions }}</td>
                                                <td>{{ item.remarque }}</td>
                                                <td style="text-align: center;" size="2">€ {{ item.totalBrut }}</td>
                                            </tr>
                                            <tr>
                                                <td><h6>Total</h6> </td>
                                                <td v-for="i in 14"
                                                    :key="i">
                                                </td>
                                                <td><h6>€ {{sum(articles,"totalBrut")}}</h6></td>
                                            </tr>
                                            <tr>
                                            </tr>
                                        </tbody>
                                    </v-table>
                                    <v-card v-if="photos.photos" >
                                        <ul>
                                            <li v-for=" el in photos.photos" >
                                            {{ el }}
                                            </li>
                                        </ul>
                                            <!-- <img  v-for=" el in photos.photos" :src="el"></img> -->
                                    </v-card>
                                    <Supprimer v-model="deleteDialog" :itemtoDelete></Supprimer>
                                </v-expansion-panel-text>
                            </v-expansion-panel>

                            <v-expansion-panel>
                                <v-expansion-panel-title color="primary">Client</v-expansion-panel-title>
                                <v-expansion-panel-text v-if="selected">
                                        <v-row>
                                            <v-checkbox :label="bonReception.client.sexe" v-model="checked" style="margin-left: 1em;" disabled></v-checkbox>
                                        </v-row>
                                        <v-row>
                                            <v-col  cols="12" md="3">
                                                <v-text-field  v-model="bonReception.client.firstname" label="Nom" disabled></v-text-field>
                                            </v-col>

                                            <v-col cols="12" md="3" >
                                                <v-text-field v-model="bonReception.client.lastname" label="Prénom" disabled></v-text-field>
                                            </v-col>

                                            <v-col cols="12" md="3">
                                                <v-text-field v-model="bonReception.client.birdhDay"
                                                        label="Date de naissance" disabled
                                                ></v-text-field>
                                            </v-col>
                                                <v-col cols="12" md="3">
                                                </v-col>
                                            <v-row>
                                                <v-col cols="12"  md="3">
                                                    <v-text-field v-model="bonReception.client.telephone" label="Téléphone" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="4">
                                                    <v-text-field v-model="bonReception.client.email" label="E-mail" disabled></v-text-field>
                                                </v-col> 
                                            </v-row>
                                        </v-row>
                                        <v-row>
                                            <v-col cols="12"  md="3">
                                                <v-text-field v-model="bonReception.client.pays" label="Pays" disabled></v-text-field>
                                            </v-col> 
                                            <v-col cols="12"  md="3">
                                                <v-text-field v-model="bonReception.client.codePostal" label="Code Postal" disabled></v-text-field>
                                            </v-col> 
                                            <v-col cols="12" md="3">
                                                <v-text-field v-model="bonReception.client.ville" label="Ville" disabled></v-text-field>
                                            </v-col> 
                                        </v-row>
                                        <v-row>
                                            <v-col cols="12"  md="5">
                                                <v-text-field v-model="bonReception.client.adresse" label="Adresse" disabled></v-text-field>
                                            </v-col> 

                                        </v-row>
                                </v-expansion-panel-text>
                            </v-expansion-panel>
                        </v-expansion-panels>
                    </div>
                    </v-main>
            </v-col>
        </v-row>
        </v-container>
    </v-layout>
</template>
<script setup>
import ListeReceptions from './ListeReceptions.vue';
import Supprimer from './Supprimer.vue'
import { ref } from 'vue';
import store from './store';
import { computed } from 'vue';
import { onMounted } from 'vue';
import axios from 'axios';


let items=store.state.listeReceptions
let panel=ref( [0, 1])
let disabled=ref(  false)
let reception=ref()
let checked=ref(true)
let deleteDialog=ref(false)
let itemtoDelete=ref()
let selected=ref(false)

let articles=ref()
let itemsStatus=ref(['En cours','Refusé','Validé'])
let bonReception=ref()
let etablissement=computed(()=>{
    
    return reception?reception.etablissement:''
}) 
let numeroBon=computed(()=>{
    return reception?reception.numeroBon:''
}) 
let etat=computed(()=>{
    return reception?reception.etat:''
}) 
let headers=ref([
    {key: 'marque',title: 'MARQUE'},
    { key: 'theme', title: 'THEME' },
    { key: 'grade', title: 'GRADE' },
    { key: 'refFourn', title: 'REF_FOURN' },
    { key: 'composition', title: 'COMPOSITION' },
    { key: 'prixPublicTTC', title: 'PRIX_TTC' },
    { key: 'sousFamille', title: 'SOUS_FAMILLE' },
    { key: 'libCouleur', title: 'COULEUR' },
    { key: 'prixAchatHT', title: 'PRIX_REPRISE' },
    { key: 'qteCommande', title: 'QTE' },
    { key: 'accessoires', title: 'ACCESSOIRES' },
    { key: 'poidnet', title: 'POIDNET_Kg' },
    { key: 'dimensions', title: 'DIMENSIONS_L*H*P' },
    { key: 'remarque', title: 'REMARQUE_ACHETEUR' },
    { key: 'totalBrut', title: 'TOTAL_BRUT' } 
    ]) 
let photos=ref()
const supprimer=(item)=>{
    itemtoDelete=item
}

const sum=(object,value)=>{
    let sum=0
    for(let key in object){
        sum=sum+(object[key][value]?Number(object[key][value]):0)
    } 
    return sum
    } 
const getReception=(item,i)=>{
    // console.log(item,i);
    
    
    bonReception=item
    articles.value=bonReception.articles
    reception.value=bonReception.reception
    photos.value=bonReception.photos
    // console.log(reception.value);
    
    // console.log(bonBeception.client);
}
function getReceptions(){  
    let url=    `http://192.0.1.138:8080/apimyedisac/receptions`
    // console.log(url)
    let config = {
    method: 'get',
    url: url
    };
    return   axios.request(config)
    .then((response) => {
        store.commit('addListeReceptions',response.data)
        // sendNumBon()
        // console.log(store.state.listeReceptions);
    })
    .catch((error) => {
    console.log(error);
    });
}
onMounted(()=>{
    getReceptions()
})

</script>
<style>
.fit-picture {
  width: 500px;
}
</style>