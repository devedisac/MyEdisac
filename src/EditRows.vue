<template>
    <div class="text-center pa-4">
      <v-dialog
        v-model="editDialog"
        max-width="600"
      >
        <v-card
          
          prepend-icon="$error"
          text="Vous voulez vraiment supprimer l'article?"
          title="Suppression"
        >
        <v-card-text>
            <v-row dense>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-combobox
                      clearable
                      label="Marques"
                      :items="itemsMarques"
                      v-model="marque"
                      variant="outlined"
                      :rules="rules(marque,'Marques')"
                  ></v-combobox>
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-combobox
                      clearable
                      label="thème"
                      :items="itemsThemes"
                      v-model="theme"
                      variant="outlined"
                      :rules="rules(theme,'thème')"
                  ></v-combobox>
              </v-col>

              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-combobox
                      clearable
                      label="Composition"
                      :items="itemsComposition"
                      v-model="composition"
                      variant="outlined"
                      :rules="rules(composition,'Composition')"
                  ></v-combobox>
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                  label="Prix PVC"
                  v-model="prixPVC"
                  prefix="€"
                  :rules="rules(prixPVC,'Prix PVC')"
                ></v-text-field>
              </v-col>

              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-combobox
                      clearable
                      label="SousFamille"
                      :items="itemsSousFamille.sort()"
                      v-model="sousFamille"
                      variant="outlined"
                      :rules="rules(sousFamille,'SousFamille')"
                  ></v-combobox>
              </v-col>

              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-combobox
                      clearable
                      label="Lib Couleur"
                      :items="itemsCouleur"
                      v-model="couleur"
                      variant="outlined"
                      :rules="rules(couleur,'Lib Couleur')"
                  ></v-combobox>
              </v-col>

              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Prix Achat"
                  v-model="prixAchat"
                  prefix="€"
                  :rules="rules(prixAchat,'Prix Achat')"
                ></v-text-field>
              </v-col>

              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="QTE"
                  v-model="qteCommande"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Poid"
                  v-model="poid"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Dimensions"
                  v-model="dimensions"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Litrage"
                  v-model="litrage"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Fournisseur"
                  v-model="codeFournisseur"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="11"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Remarque"
                  v-model="remarque"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              
              </v-col>
            </v-row>
        </v-card-text>
          <template v-slot:actions>

            <v-card-actions>
                <v-btn
                    text="Annuler"
                    @click="editDialog = false"
                    variant="plain"
                    color="red"
                ></v-btn>
                <v-btn
                    color="green"
                    text="Modifier"
                    @click="modifier();editDialog = false"
                    variant="plain"
                ></v-btn>
            </v-card-actions>  
          </template>
        </v-card>
      </v-dialog>
    </div>
  </template>
<script setup>
import store from './store';
import {ref,computed, onMounted} from 'vue'
const props=defineProps({
    itemtoEdit:Object
})
let editDialog=defineModel()
const modifier=()=>{
        store.commit('editRowArticlePopUp',props.itemtoEdit)
    }
let itemsMarques=computed(()=>{return store.state.marques})
let itemsThemes=ref(['FRP-Fripe','PTC-Particulier','LUX-Luxe'])
let itemsComposition=ref(['03-Cuir','06-Synthétique'])

let itemsSousFamille=computed(()=>{
  let arr=store.state.familles.map(el=>el=el.split('|')[2])
  return arr.filter((x, i) => arr.indexOf(x) === i)})
 let itemsCouleur=ref(['black','red','green'])
 let marque=ref()
 let theme=ref()
 let composition=ref()
 let couleur=ref()
 let sousFamille=ref()
 let prixPVC=ref()
 let prixAchat=ref()
 let remarque=ref()
 let codeFournisseur=ref()
 let litrage=ref()
 let dimensions=ref()
 let poid=ref()
 let qteCommande=ref()





let rules=(value,libelle)=>{
  if (value) return [true]
    return [`Vous devez renseigner le ${libelle}`]
 }
 onMounted(()=>{
    // console.log(props.itemtoEdit);
    
 })



//  let marque=ref(props.itemtoEdit.marque)
//  let theme=ref(props.itemtoEdit.theme)
//  let composition=ref(props.itemtoEdit.composition)
//  let couleur=ref(props.itemtoEdit.libCouleur)
//  let sousFamille=ref(props.itemtoEdit.sousFamille)
//  let prixPVC=ref(props.itemtoEdit.prixPublicTTC)
//  let prixAchat=ref(props.itemtoEdit.prixAchatHT)
//  let remarque=ref(props.itemtoEdit.remarque)
//  let codeFournisseur=ref(props.itemtoEdit.codeFournisseur)
//  let litrage=ref(props.itemtoEdit.litrage)
//  let dimensions=ref(props.itemtoEdit.dimensions)
//  let poid=ref(props.itemtoEdit.poidnet)
//  let qteCommande=ref(props.itemtoEdit.qteCommande)

</script>