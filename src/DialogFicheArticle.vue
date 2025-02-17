<template>
    <div class="pa-4 text-center">
      <v-dialog
        v-model="dialog"
        max-width="400"
      >
        <template v-slot:activator="{ props: activatorProps }">
          <!-- <v-btn
            size="small"
            class="text-none font-weight-regular"
            v-bind="activatorProps"
          ><v-icon icon="$vuetify"></v-icon></v-btn> -->

          <!-- <v-btn v-bind="activatorProps" variant="text" size="small"> -->
            <!-- <v-icon class="iconplus" icon="mdi-plus" v-bind="activatorProps" ></v-icon> -->
            <i class="mdi-plus mdi v-icon notranslate v-theme--light v-icon--size-default v-icon--clickable iconplus" v-bind="activatorProps"></i>
          <!-- </v-btn> -->
        </template>
  
        <v-card
          
          title="User Profile"
        >
          <v-card-text>
            <v-row dense>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                  label="Acheteur"
                  v-model="acheteur"
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                 
                  label="Pôle"
                  v-model="pole"
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                  label="Code dounier"
                  v-model="douanier"
                  
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                  label="Composition"
                  v-model="composition"
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                  label="Pays*"
                  v-model="pays"
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
                <v-text-field
                  label="Fournisseur"
                  v-model="fournisseur"
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Code Thème"
                  v-model="codeTheme"
                ></v-text-field>
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Code Marque"
                  v-model="codeMarque"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Prix Achat"
                  v-model="PrixAchat"
              ></v-text-field>
              
              </v-col>
            </v-row>
  
            <small class="text-caption text-medium-emphasis">*indicates required field</small>
          </v-card-text>
  
          <v-divider></v-divider>
  
          <v-card-actions>
            <v-spacer></v-spacer>
  
            <v-btn
              text="Fermer"
              variant="plain"
              @click="dialog = false"
              color="red"
            ></v-btn>
  
            <v-btn
              color="primary"
              text="Valider"
              variant="plain"
              @click="dialog = false"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </template>
  <script setup>
import { ref } from 'vue';
const props= defineProps({
    references:Object
  })



    const dialog=ref(false)
    const acheteur=ref(props.references[Object.keys(props.references)[0]].ACHETEUR)
    const pole=ref(props.references[Object.keys(props.references)[0]].POLE)
    const douanier=ref(props.references[Object.keys(props.references)[0]].CODE_CATDOUANIE)
    const codeTheme=ref(props.references[Object.keys(props.references)[0]].CODE_THEME)
    const pays=ref(props.references[Object.keys(props.references)[0]].CODE_PAYSORIGINE)
    const composition=ref(props.references[Object.keys(props.references)[0]].CODE_COMPOSITION)
    const fournisseur=ref(props.references[Object.keys(props.references)[0]].CODE_FOURN)
    const codeMarque=ref(props.references[Object.keys(props.references)[0]].CODE_MARQUE)
    const PrixAchat=ref('')

  </script>

  <style>
  .iconplus{
    cursor: pointer;
  }
  .iconplus:hover{
    background-color: antiquewhite;
  }
  </style>