<template>
  <form action="" @submit.prevent="addArticles()">
    <div class="pa-4 text-center">
    <v-dialog
      v-model="dialog"
      max-width="600"
    >
      <template v-slot:activator="{ props: activatorProps }">
          <!-- <v-icon class="iconplus" icon="mdi-plus" v-bind="activatorProps" ></v-icon> -->
          <v-btn prepend-icon="mdi-plus" v-bind="activatorProps" >
            Ajouter
        </v-btn>
      </template>
      <v-card
        title="Ajouter un article"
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
                  label="Prix Public TTC"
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
                      :items="itemsSousFamille.filter(el=>el.split('')[0]=='F').sort()"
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
                  :rules="rules(prixAchat,'QTE')"
              ></v-text-field>
              
              </v-col>
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Poids"
                  v-model="poids"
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
              <v-col
                cols="12"
                md="4"
                sm="6"
              >
              <v-text-field
                  label="Nombre"
                  v-model="nbre"
                  required
                  :rules="rules(prixAchat,'Nombre')"
              color="red"
              ></v-text-field>
              
              </v-col>
            </v-row>

            <small class="text-caption text-medium-emphasis">*les colonnes rouges sont obligatoires</small>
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
              :disabled="prixPVC<=0||prixAchat<=0||!composition||!theme||!marque||!sousFamille||!couleur||nbre<0?true:false"
              @click="dialog = false;addArticles(nbre)"
              type="submit" 
            ></v-btn>
            <!-- <v-btn 
            class="mt-2" type="submit" @click="addArticles()" block>Submit</v-btn> -->
          </v-card-actions>  
        </v-card>
        
      
    </v-dialog>

  </div>
  </form>
  
</template>
<script setup>
import { ref,computed } from 'vue';
import store from './store';
import axios from 'axios'
 let disabled=ref()
 let nbre=ref()
 let itemsMarques=computed(()=>{return store.state.marques})
 let itemsThemes=ref(['FRP-Fripe','PTC-Particulier','LUX-Luxe'])
 let itemsComposition=ref(['03-Cuir','06-Synthétique'])
 let itemsSousFamille=ref(['F1A-sac bandoulière',	'F1B-sac porté épaule',	'F1C-sac porté main',	'F1D-sac banane',	'F1E-sac à dos',	'F1F-sac de cérémomie',	'F1G-sac de soirée',	'F2A-porte-monnaie',	'F2B-portefeuille',	'F2C-porte-chéquier',	'F2D-tout-en-un',	'F2E-porte-clefs',	'F2F-porte-cartes',	'F2G-porte-papiers',	'F2H-étui lunettes',	'F2I-étui cigarettes',	'F2K-étui téléphone',	'F2L-trousse',	'F2M-agenda',	'F2N-étui passeport',	'F3A-gants',	'F3B-parapluie',	'F3C-ceinture',	'F3D-foulard',	'F3E-écharpe',	'F3F-chapeau',	'F3G-porte sac',	'F3H-organiseur de sac',	'F3I-coffret bijoux',	'F3J-coffret cadeau',	'F3K-sac provision à roulettes',	'F3L-sac provision',	'F3M-bijoux',	'F3N-bijoux de sac',	'F3O-bandoulière de sac',	'F3P-bonnet',	'F3Q-étole',	'F3R-masque lavable',	'F3S-Coque téléphone',	'F3T-Casquette',	'F3U-Chaine coque téléphone',	'F3V-Bandoulière coque téléphone',	'F3W-Patch',	'F3X-Adaptateur de telephone'])
 let itemsCouleur=store.state.itemColors
 let couleur=ref()
 let sousFamille=ref()
 let marque=ref()
 let theme=ref()
 let composition=ref()
 let prixPVC=ref()
 let prixAchat=ref()
 let remarque=ref()
 let codeFournisseur=ref()
 let litrage=ref()
 let dimensions=ref()
 let poids=ref()
 let qteCommande=ref()
 let cab=ref()
//  console.log(composition.value);
 
  function gererateEAN13(){
    console.log('test',store.state.cab);
    let ean=Number(store.state.cab)+10
    let ean13=ean.toString().substring(0,12)
    let c=Number(ean13[0])+Number(ean13[2])+Number(ean13[4])+Number(ean13[6])+Number(ean13[8])+Number(ean13[10])
    let b= 3*(Number(ean13[1])+Number(ean13[3])+Number(ean13[5])+Number(ean13[7])+Number(ean13[9])+Number(ean13[11]))
    let cle=(10-(b+c)%10)%10
    return ean13+cle.toString()
  }

 let article=computed(()=> {
    return {
      pole:'SecondLife',
      refFourn:  `${prixPVC.value}-${composition.value?composition.value.split('-')[0]=='03'?'C':'S':''}-${sousFamille.value?sousFamille.value.split('-')[0]:''}`,
      nomProduit: `${prixPVC.value}-${composition.value?composition.value.split('-')[0]=='03'?'C':'S':''}-${sousFamille.value?sousFamille.value.split('-')[0]:''}`,
      marque:  marque.value,
      theme:  composition.value,
      composition:  theme.value,
      prixPublicTTC:  prixPVC.value,
      sousFamille:  sousFamille.value,
      libCouleur:  couleur.value,
      prixAchatHT:  prixAchat.value,
      qteCommande:  qteCommande.value,
      poidnet:  poids.value,
      dimensions:  dimensions.value,
      litrage:  litrage.value,
      codeFournisseur:  codeFournisseur.value,
      remarque:  remarque.value,
      totalBrut:  qteCommande.value&&prixAchat.value?qteCommande.value*prixAchat.value:0,
      coefBrut:  prixAchat.value&&prixPVC.value?Number(prixPVC.value/prixAchat.value).toFixed(2):0,
      totalPVpublic:  qteCommande.value&&prixPVC.value?qteCommande.value*prixPVC.value:0
      
    }
 })
 let sum=(object,value)=>{
  let sum=0
  for(key in object){
    sum=sum+key
  }
 }
 let rules=(value,libelle)=>{
  if (value) return [true]
    return [`Vous devez renseigner le ${libelle}`]
 }
        
          
 async function addArticles(nbre){
  
  await getID()
  await getCAB()

  for(let i=0 ;i<nbre;i++){
    store.commit('addRowArticle',{...article.value,id:'FRI-'+(store.state.countId++).toString().padStart(6,"0")+couleur.value.split('-')[0],
    cab:gererateEAN13()
    })
    // console.log(store.state.articlesFripe);
    // console.log('gen',gererateEAN13());
    
    store.commit('updateglobalID',store.state.countId++)
    store.commit('updateCAB',gererateEAN13())
    console.log('updateCAB',store.state.cab);
    console.log('updateglobalID',store.state.countId);
    
    
  }
  sendGlobalID()
  sendCAB()
  
 }
 function getID(){  
    let url=    `http://192.0.1.138:8080/apimyedisac/getID`
    // console.log(url)
    let config = {
    method: 'get',
    url: url
    };
    return   axios.request(config)
    .then((response) => {
        cab.value=response.data
        store.commit('updateglobalID',response.data)
    })
    .catch((error) => {
    console.log(error);
    });

  }
  const sendGlobalID=()=>{
    
    let data = {countId:store.state.countId}
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://192.0.1.138:8080/apimyedisac/getID',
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

  function getCAB(){  
    let url=    `http://192.0.1.138:8080/apimyedisac/cab`
    // console.log(url)
    let config = {
    method: 'get',
    url: url
    };
    return   axios.request(config)
    .then((response) => {
        store.commit('updateCAB',response.data)
    })
    .catch((error) => {
    console.log(error);
    });
  }
  const sendCAB=()=>{
    
    let data = {cab:store.state.cab}
    console.log('send',data);
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://192.0.1.138:8080/apimyedisac/cab',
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

  



  const dialog=ref(false)
  const ordered=(referenced) =>{
    return referenced.sort().reduce(
        (a,b)=>a>b?1:-1
      );
  }


</script>
