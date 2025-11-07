<template>
    <v-layout v-if="store.state.user.token&&groupe.find(g=>g==store.state.user.groupe)">
        <v-table>
            <tbody>
                <tr>
                    <td>
                        <v-navigation-drawer>
                            <v-card>
                                <v-overlay v-model="store.state.waiting"></v-overlay>
                                <v-list-item title="Liste de réceptions" subtitle="Vuetify"></v-list-item>
                                <!-- <table border="1" rowspan="0" colspan="0"> -->
                                <!-- <fieldset>
                                    <legend >Choose your monster's features:</legend> -->
                                <!-- <table style="margin-left: 7px;">
                                    <tbody >
                                        <tr>
                                            <td @change="ticket=true;sticket=false;getReceptions()"><input class="form-check-input" type="checkbox"  label="Avec"  v-model="ticket" ><label for="ticket">Avec Ticket</label></td>
                                            <td @change="sticket=true;ticket=false;getReceptions()"><input class="form-check-input" type="checkbox" label="Sans"  v-model="sticket" ><label for="sticket">Sans Ticket</label></td>
                                        </tr>
                                        <tr  v-if="ticket||sticket">
                                            <td @change="finished=false;getReceptions()"><input class="form-check-input" type="checkbox" label="Encours" v-model="inProgress" ><label for="Encours">Encours</label></td>
                                            <td @change="inProgress=false;accepted=false;denied=false;getReceptions()"><input class="form-check-input" type="checkbox" label="Termine" v-model="finished" ><label for="Termine">Terminé</label></td> 
                                        </tr>
                                        <tr v-if="inProgress">
                                            <td @change="finished=false;accepted=false;denied=false;getReceptions();"><input class="form-check-input" type="checkbox" label="ATT" v-model="attente" ><label for="ATT">Attente</label></td>
                                            <td @change="finished=false;attente=false;denied=false;getReceptions()"><input class="form-check-input" type="checkbox" label="OK" v-model="accepted" ><label for="OK">Accepté</label></td>
                                            <td @change="finished=false;attente=false;accepted=false;getReceptions()"><input class="form-check-input" type="checkbox" label="KO" v-model="denied" ><label for="KO">Refusé</label></td>
                                        </tr>
                                    </tbody>
                                </table> -->
                                <!-- </fieldset> -->
                                <!-- <v-row>
                                    <v-checkbox label="Avec" v-model="ticket" @change="sticket=false;getReceptions()" style="margin-left: 1em;"></v-checkbox>
                                    <v-checkbox label="Sans" v-model="sticket" @change="ticket=false;getReceptions()"></v-checkbox> 
                                </v-row> -->
                                <v-row >
                                    <v-checkbox label="Encours" v-model="inProgress" @change="finished=false;getReceptions()" style="margin-left: 1em;"></v-checkbox>
                                    <v-checkbox label="Terminé" v-model="finished" @change="inProgress=false;accepted=false;denied=false;getReceptions()"></v-checkbox> 
                                </v-row>
                                 <v-row v-if="inProgress">
                                    <v-checkbox label="ATT" v-model="attente" @change="finished=false;accepted=false;denied=false;getReceptions();" style="margin-left: 1em;"></v-checkbox> 
                                    <v-checkbox label="OK" v-model="accepted" @change="finished=false;attente=false;denied=false;getReceptions()"></v-checkbox>
                                    <v-checkbox label="KO" v-model="denied" @change="finished=false;attente=false;accepted=false;getReceptions()"></v-checkbox> 
                                </v-row> 
                                <v-text-field
                                    v-model="rechercher"
                                    label="Rechercher"
                                ></v-text-field>
                                
                                <v-list>
                                    <v-divider></v-divider>
                                    <v-list-item 
                                        v-for="(item, i) in listeReceptions"
                                        :key="i"
                                        :value="item"
                                        color="primary"
                                        variant="plain"
                                        @click="getReception(item,i);selected=true"
                                    >
                                    <button type="button" class="btn btn-outline-secondary btn-sm" style="width: 200px;">
                                        <span>{{ item.title}}</span><br>

                                        <span v-if="item.reception.informations" :style="[item.reception.informations.match(/ref/gmi)?{'color':'red'}:{'color':'green'}]">
                                            {{ `${item.reception.informations?''+item.reception.informations:''}`}}
                                        </span> 
                                    </button>
                                    
                                </v-list-item>
                                </v-list>
                            </v-card> 
                        </v-navigation-drawer>
                    </td>
                    <td  >
                        <v-main  >
                            <div >
                            <v-expansion-panels
                            v-model="panel"
                            :disabled="disabled"
                            multiple
                            >
                                <v-expansion-panel >
                                    <v-expansion-panel-title color="primary">Réception</v-expansion-panel-title>
                                    <v-expansion-panel-text v-if="selected">
                                        <div v-if="selected">
                                            <v-row >
                                                <v-col cols="12"  md="1">
                                                    <v-text-field  v-model="reception.etablissement" label="Magasin" disabled></v-text-field> 
                                                </v-col> 
                                                <v-col cols="12"  md="1">
                                                    <v-text-field v-model="reception.numeroBon" label="Numéro" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12"  md="2">
                                                    <v-text-field  :value="reception.date.split('T')[0]" label="Date" disabled></v-text-field> 
                                                </v-col> 
                                                <v-col cols="12" md="2">
                                                    <v-text-field  v-model="reception.vendeur" label="Vendeuse/Vendeur" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="2">
                                                    <v-combobox  v-model="reception.etat" label="Status" :items="itemsStatus" :disabled="reception&&termine"></v-combobox>
                                                </v-col> 
                                                <v-col cols="12"  md="3">
                                                    <v-text-field v-model="reception.informations" label="Motif" :disabled="reception&&termine||!reception.etat.match(/refus/gmi)"
                                                    
                                                    ></v-text-field>
                                                </v-col>
                                                <v-col cols="12" md="2">
                                                    <v-text-field  v-model="reception.ticket" label="Ticket?" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="2">
                                                    <v-text-field  v-model="reception.bonAchat" label="Bon Achat" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="2">
                                                    <v-text-field  v-model="reception.choixReprise" label="Choix Reprise" disabled></v-text-field>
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
                                                    <td>
                                                        <select @change="modifier($event.target.value,title,item.id,'grade')"> 
                                                            <option > {{ item.grade }}
                                                            </option>
                                                            <option v-for="el in itemsGrade" >{{ el }}
                                                            </option>
                                                        </select>
                                                    </td>
                                                    <td>{{ item.refFourn }}</td>
                                                    <td>{{ item.composition }}</td>
                                                    <td>€<input type="text"  :value="item.prixPublicTTC!=0?item.prixPublicTTC:''" :style="[item.prixPublicTTC!=0?{'text-align': 'center' ,'size':3}:{'background-color':'pink','text-align': 'center' ,'size':3}]" style="text-align: center;" size="3" @change="modifier($event.target.value,title,item.id,'prixPublicTTC')"></td>
                                                    <td>{{ item.sousFamille }}</td>
                                                    <td>{{ item.libcouleur }}</td>
                                                    <td >€{{ item.prixAchatHT }}</td>
                                                    <td>€{{ item.prixAchatOrigine }}</td>
                                                    <td><input type="text"  :value="item.qteCommande" style="text-align: center;" size="2" @change="modifier($event.target.value,title,item.id,'qteCommande')"> </td>
                                                    <td><ul ><li v-for="el in item.accessoires">{{ el }}</li></ul></td>
                                                    <td>{{ item.poidnet }}</td>
                                                    <td>{{ item.dimensions }}</td>
                                                    <td>{{ item.remarque }}</td>
                                                    <td style="text-align: center;" size="2">€ {{ item.totalBrut }}</td>
                                                </tr>
                                                <tr>
                                                    <td><h6>Total</h6> </td>
                                                    <td v-for="i in 15"
                                                        :key="i">
                                                    </td>
                                                    <td><h6>€ {{sum(articles,"totalBrut")}}</h6></td>
                                                </tr>
                                                <tr>
                                                </tr>
                                            </tbody>
                                        </v-table>
                                        <div v-if="photos.photos">
                                            <table>
                                                <tbody>
                                                    <tr> 
                                                        <td>
                                                            <button style="margin-left: 5px;" v-for="(el, index) in photos.photos" @click="imageDialog=true;getPhotos(el)" type="button" class="btn btn-outline-secondary btn-sm">Photo {{ index+1 }}</button>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table> 
                                        </div>
                                    </v-expansion-panel-text>
                                </v-expansion-panel>

                                <v-expansion-panel>
                                    <v-expansion-panel-title color="primary">Client</v-expansion-panel-title>
                                    <v-expansion-panel-text v-if="selected">
                                            <v-row>
                                                <v-checkbox :label="bonReception.client.sexe" v-model="checked" style="margin-left: 1em;" disabled></v-checkbox>
                                            </v-row>
                                            <v-row>
                                                <v-col  cols="12" md="2">
                                                    <v-text-field  v-model="bonReception.client.firstname" label="Prénom" disabled></v-text-field>
                                                </v-col>

                                                <v-col cols="12" md="2" >
                                                    <v-text-field v-model="bonReception.client.lastname" label="Nom" disabled></v-text-field>
                                                </v-col>

                                                <v-col cols="12" md="2">
                                                    <v-text-field v-model="bonReception.client.birdhDay" label="Date de naissance" disabled
                                                    ></v-text-field>
                                                </v-col>

                                                <v-col cols="12"  md="2">
                                                    <v-text-field v-model="bonReception.client.telephone" label="Téléphone" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="3">
                                                    <v-text-field v-model="bonReception.client.email" label="E-mail"></v-text-field>
                                                </v-col> 
                                            </v-row>
                                            <v-row>
                                                <v-col cols="12"  md="2">
                                                    <v-text-field v-model="bonReception.client.pays" label="Pays" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12"  md="2">
                                                    <v-text-field v-model="bonReception.client.codePostal" label="Code Postal" disabled></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="2">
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

                                <v-expansion-panel>
                                    <v-expansion-panel-title color="primary">Emailing</v-expansion-panel-title>
                                    <v-expansion-panel-text v-if="selected">
                                            <v-row>
                                                <v-col cols="12" md="3">
                                                    <v-text-field v-model="bonReception.client.email" label="E-mail"></v-text-field>
                                                </v-col> 
                                                <v-col cols="12" md="2">
                                                    <v-text-field v-model="reception.prenom" label="Prénom"></v-text-field>
                                                </v-col> 
                                                
                                                <v-col cols="12" md="1">
                                                    <v-btn :text="attente?'Relancer':'E-mail'" :color="attente?'warning':'success'" @click="reSendEmail()"></v-btn>
                                                </v-col> 
                                            </v-row>
                                    </v-expansion-panel-text>
                                </v-expansion-panel>

                            </v-expansion-panels>
                            <v-dialog  width="500">
                                <template v-slot:activator="{ props: activatorProps }">
                                    <v-btn v-if="reception"
                                    v-bind="activatorProps"
                                    color="success"
                                    text="Valider"
                                    variant="flat"
                                    :disabled="etat()"
                                    block
                                    ></v-btn>
                                </template>

                                <template v-slot:default="{ isActive }">
                                    <v-card title="Validation">
                                    <v-card-text>
                                        Vous voulez vraiment valider la reception?
                                    </v-card-text>

                                    <v-card-actions>
                                        <v-spacer></v-spacer>
                                        <input :rules="rules(mdpSaisie)" :style="[mdpSaisie==mdp?{'color':'green'}:{'background-color':'pink','color':'red'}]"
                                        type="text" class="form-control" placeholder="mot de passe" aria-label="mot de passe" aria-describedby="basic-addon2" v-model="mdpSaisie">
                                        <v-btn
                                        text="Annuler"
                                        @click="isActive.value = false"
                                        color="warning"
                                        ></v-btn>
                                        <v-btn
                                        text="Terminer"
                                        @click="isActive.value = false;validerReception()"
                                        :disabled="mdpSaisie===mdp?false:true"
                                        color="success"
                                        ></v-btn>
                                    </v-card-actions>
                                    </v-card>
                                </template>
                            </v-dialog>
                            <div class="text-center pa-4">
                                <!-- <v-btn @click="validerArticles();dialogFinale=true;terminer=true"  block  color="success" :disabled="terminer||store.state.articlesFripe.length==0||!email||!store.state.signature.exist" >
                                Valider 
                                </v-btn> -->
                                
                            
                                <v-dialog
                                    v-model="dialogEmail"
                                    width="auto"
                                >
                                    <v-card
                                    max-width="400"
                                    prepend-icon="mdi-update"
                                    :text="`Le dernier email a été renvoyé`"
                                    title="Email envoyé"
                                    >
                                    <template v-slot:actions>
                                        <v-btn
                                        class="ms-auto"
                                        text="Ok"
                                        @click="dialogEmail = false"
                                        ></v-btn>
                                    </template>
                                    </v-card>
                                </v-dialog>
                            </div>
                        </div>
                        </v-main>

                    </td>
                </tr>
            </tbody>
        </v-table>
    </v-layout>
    <div class="text-center pa-4">
      <v-dialog v-model="imageDialog" width="600">
        <v-card width="600">
            <v-img
                width="600"
                cover
                :src="srcImage"
            ></v-img>
        </v-card>
      </v-dialog>
    </div>
</template>
<script setup>
import Supprimer from './Supprimer.vue'
import { ref,watch } from 'vue';
import store from './store';
import { onMounted } from 'vue';
import axios from 'axios';

let rechercher=ref()
let listeReceptions=ref(store.state.listeReceptions.receptions.sort((a,b)=>{return b.reception.numeroBon-a.reception.numeroBon}))
watch(rechercher,()=>{
    let regex = new RegExp(rechercher.value, "i")
     listeReceptions.value=store.state.listeReceptions.receptions.filter(el=>(`${el.title}${el.reception.informations?'-'+el.reception.informations:''}`).match(regex)).sort((a,b)=>{return b.reception.numeroBon-a.reception.numeroBon})
})
const modifier=(value,title,id,champs)=>{
    store.commit('editRowArticleReception',{'value':value,'title':title,'id':id,'champs':champs})
}
let etat=()=>{

    return (reception.value&&(reception.value.etat.match(/cours/gmi)||(reception.value.etat.match(/proposition/gmi)&&articles.value[0].prixAchatHT==0)||(reception.value.etat.match(/valid/gmi)&&reception.value.ticket.match(/non/gmi))||termine.value||(!reception.value.etat.match(/REFUS_CLIENT/gmi)&&reception.value.etat.match(/refus/gmi)&&(reception.value.informations==''||reception.value.informations==null))))?true:false
}
let dialogEmail=ref(false)
let groupe=ref(['A','B'])
let panel=ref( [0, 1])
let itemtoDelete=ref()
let imageDialog=ref(false)
let srcImage=ref()
let itemsGrade=ref(['A','B','C'])
let articles=ref()
let itemsStatus=ref(['En cours','Refusé','Validé','Proposition'])
let bonReception=ref()
let title=ref()
let mdpSaisie=ref()

let headers=ref([
    { key: 'marque',title: 'marque'},
    { key: 'theme', title: 'theme' },
    { key: 'grade', title: 'GRADE' },
    { key: 'refFourn', title: 'ref_fourn' },
    { key: 'composition', title: 'COMPOSITION' },
    { key: 'prixPublicTTC', title: 'PRIX_TTC' },
    { key: 'sousFamille', title: 'SOUS_FAMILLE' },
    { key: 'libcouleur', title: 'couleur' },
    { key: 'prixAchatHT', title: 'PRIX_REPRISE' },
    { key: 'prixAchatOrigine', title: 'PRIX_ORIGINE' },
    { key: 'qteCommande', title: 'QTE' },
    { key: 'accessoires', title: 'ACCESSOIRES' },
    { key: 'poidnet', title: 'poidsnet' },
    { key: 'dimensions', title: 'DIMENSIONS_L*H*P' },
    { key: 'remarque', title: 'REmarque_acheteur' },
    { key: 'totalBrut', title: 'TOTAL_BRUT' } 
    ]) 
let photos=ref()
const supprimer=(item)=>{
    itemtoDelete=item
}
let inProgress=ref(false)
let finished=ref(false)
let accepted=ref(false)
let attente=ref(false)
let denied=ref(false)
let reception=ref()
let checked=ref(true)
let disabled=ref(false)
let deleteDialog=ref(false)
let selected=ref(false)
let photo=ref()
let termine=ref()
const mdp=ref('fripe')

const sum=(object,value)=>{
    let sum=0
    for(let key in object){
        sum=sum+(object[key][value]?Number(object[key][value]):0)
    } 
    return sum
    } 
let rules=(value)=>{
    if (value===mdp.value){
        return [true]
      } else{
        return [`Mot de passe n'est pas correcte`]
      }
  }
const getReception=(item,i)=>{
    photo.value=''
    bonReception.value=item
    articles.value=bonReception.value.articles
    reception.value=bonReception.value.reception
    photos.value=bonReception.value.photos
    photos.value.photos.shift()
    termine.value=bonReception.value.termine
    title.value=bonReception.value.title    
}
function getReceptions(){  
    store.commit('updateWaiting')  
    let url=    `http://vps-7154040e.vps.ovh.net:8282/apimyedisac/receptions`
    let config = {
    method: 'get',
    url: url,
    params:{finished:finished.value,inprogress:inProgress.value,attente:attente.value,accepted:accepted.value,denied:denied.value}
    };
    return   axios.request(config)
    .then((response) => {
        store.commit('addListeReceptions',response.data)
        listeReceptions.value=store.state.listeReceptions.receptions.sort((a,b)=>{return b.reception.numeroBon-a.reception.numeroBon})
        store.commit('updateWaiting')  

    })
    .catch((error) => {
    console.log(error);
    });
}

async  function getPhotos (el){

    let config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: 'http://vps-7154040e.vps.ovh.net:8282/apimyedisac/getphoto',
    headers: { 
        'Content-Type': 'application/json'
    },
    params : {photo:el}
    }

    return axios.request(config)
    .then((response) => { 
        srcImage.value=response.data
        
    })
    .catch((error) => {
    console.log(error);
    });
}

async  function validerReception(){

    termine.value=true
    let data = {...bonReception.value,termine:termine.value}
    store.commit('terminerReception',data)   
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://vps-7154040e.vps.ovh.net:8282/apimyedisac/recordsfripe',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    return axios.request(config)
    .then((response) => {    
    })
    .catch((error) => {
    console.log(error);
    });
 }
 async function reSendEmail(){

    dialogEmail.value=true
    let data = {...bonReception.value,attente:attente.value}
        
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://vps-7154040e.vps.ovh.net:8282/apimyedisac/resendemail',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }

    return axios.request(config)
    .then((response) => { 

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
.photo {
    color:blue;
    cursor: pointer;
}
.photo:hover{
    background-color: lightgrey
}
</style>