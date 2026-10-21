<template>
    <div class="pa-4 text-center">
      <v-dialog
        v-model="dialog"
        max-width="400"
      >
        <!-- <template v-slot:activator="{ props: activatorProps }">
            <v-icon class="iconplus" icon="mdi-plus" v-bind="activatorProps" ></v-icon>
        </template> -->
        <v-card
          title="Fiche Article"
        >
          <v-card-text>
            <v-row dense>
              <v-col cols="12"  md="4" sm="6">
                <v-text-field
                  density="compact" variant="outlined"
                  label="Acheteur"
                  :value="props.references[Object.keys(props.references)[0]].acheteur" 
                  v-model="acheteur"
                ></v-text-field>
              </v-col>
              <v-col  cols="12"  md="4"  sm="6"
              >
                <v-text-field  density="compact" variant="outlined" label="Pôle"  :value="props.references[Object.keys(props.references)[0]].pole"   v-model="pole"
                ></v-text-field>
              </v-col>
  
              <v-col  cols="12"  md="4"  sm="6"
              >
                <v-text-field
                  label="Code dounier" density="compact" variant="outlined"
                  :value="props.references[Object.keys(props.references)[0]].code_catdouanie" 
                  v-model="douanier"
                ></v-text-field>
              </v-col>
  
              <v-col  cols="12" md="4"  sm="6"
              > 
                <v-combobox
                    clearable
                    label="Composition"
                    :items="store.state.composition"
                    v-model="props.references[Object.keys(props.references)[0]].code_composition"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                  <!-- <v-text-field
                    label="Composition" density="compact" variant="outlined"
                    :value="props.references[Object.keys(props.references)[0]].code_composition" 
                    v-model="composition"
                  ></v-text-field> -->
              </v-col>
  
              <v-col cols="12"  md="4" sm="6"
              >
                <v-text-field
                  label="Pays" density="compact" variant="outlined"
                  :value="props.references[Object.keys(props.references)[0]].code_paysorigine" 
                  v-model="pays"
                ></v-text-field>
              </v-col>
  
              <v-col  cols="12"  md="4" sm="6"
              >
                <v-text-field
                  label="Fournisseur" density="compact" variant="outlined"
                  :value="props.references[Object.keys(props.references)[0]].code_fourn" 
                  v-model="fournisseur"
                ></v-text-field>
              </v-col>
  
              <v-col  cols="12"  md="4"  sm="6"
              >
              <v-text-field
                  label="Code Thème" density="compact" variant="outlined"
                  :value="props.references[Object.keys(props.references)[0]].code_theme" 
                  v-model="codeTheme"
                ></v-text-field>
              </v-col>
  
              <v-col cols="12" md="4"  sm="6"
              >
              <v-text-field
                  label="Code marque" density="compact" variant="outlined"
                  :value="props.references[Object.keys(props.references)[0]].code_marque" 
                  v-model="codemarque"
              ></v-text-field>
              
              </v-col>
              <v-col cols="12" md="4" sm="6">
                <v-text-field label="Prix Achat" v-model="PrixAchat" density="compact" variant="outlined"></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" md="6" sm="6">
              <v-btn color="red"
                  @click="deletePromo();dialogFinale=true"
                  >Supprimer pormo</v-btn>
              </v-col>
            </v-row>
            <small class="text-caption text-medium-emphasis">*indicates required field</small>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text="Fermer" variant="plain" @click="dialog = false" color="red"></v-btn>
            <v-btn color="primary" text="Valider" variant="plain" @click="dialog = false"></v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>

    <div class="text-center pa-4">
        <v-dialog v-model="dialogFinale" width="auto"
        >
          <v-card max-width="400" prepend-icon="$error"
          :text="`La référence ${props.references[Object.keys(props.references)[0]].reference_y2} a été supprimé de la promotion ${props.references[Object.keys(props.references)[0]].type_promo}`"
          title="Vérification en cours"
          >
          <template v-slot:actions>
              <v-btn class="ms-auto" text="Ok" @click="dialogFinale = false"></v-btn>
          </template>
          </v-card>
        </v-dialog>
    </div>
  </template>
  <script setup>
import { ref } from 'vue';
import axios from 'axios'
import store from './store';
const dialogFinale=ref(false)
const props= defineProps({
    references:Object,
    dialog:Boolean
  })



    const dialog=props.dialog
    const acheteur=ref(props.references[Object.keys(props.references)[0]].acheteur)
    const pole=ref(props.references[Object.keys(props.references)[0]].pole)
    const douanier=ref(props.references[Object.keys(props.references)[0]].code_catdouanie)
    const codeTheme=ref(props.references[Object.keys(props.references)[0]].code_theme)
    const pays=ref(props.references[Object.keys(props.references)[0]].code_paysorigine)
    const composition=ref(props.references[Object.keys(props.references)[0]].code_composition)
    const fournisseur=ref(props.references[Object.keys(props.references)[0]].code_fourn)
    const codemarque=ref(props.references[Object.keys(props.references)[0]].code_marque)
    const PrixAchat=ref('')
    const deletePromo=()=>{
      // console.log(props.references.code_marque);
      store.commit('deletePromo',{marque:props.references[Object.keys(props.references)[0]].code_marque,theme:props.references[Object.keys(props.references)[0]].code_theme,reference:props.references[Object.keys(props.references)[0]].reference_y2})
         
      let data = {articles:props.references}
      let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'https://my.edisac.com/api/deletepromo',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
      },
      data : data
      }
      return axios.request(config)
      .then((response) => { 
          // console.log(response);
           
      })
      .catch((error) => {
      //console.log(error);
      });
    }
  </script>

  <style>
  .iconplus{
    cursor: pointer;
  }
  .iconplus:hover{
    background-color: antiquewhite;
  }
  </style>