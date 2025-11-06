<template>
  <form action="" @submit.prevent="sendArticle()">
    <div class="pa-4 text-center">
    <v-dialog
      v-model="dialog"
      max-width="600"
    >
      <template v-slot:activator="{ props: activatorProps }">
          <v-btn prepend-icon="mdi-plus" v-bind="activatorProps" color="primary" :disabled="terminer">
            Ajouter
        </v-btn>
      </template>
      <v-card
        title="Ajouter un article"
      >
        
          <v-card-text>
            <v-row dense>
              <v-col  cols="12" md="4" sm="6"
              >
              <v-combobox
                      clearable
                      label="marques"
                      :items="itemsmarques"
                      v-model="marque"
                      variant="outlined"
                      :rules="rules(marque,'marques','')"
                      :style="[marque?{'color':'green'}:{'color':'red'}]"
                  ></v-combobox>
              </v-col>
              <v-col  cols="12" md="4" sm="6"
              >
              <v-combobox
                      clearable
                      label="thème"
                      :items="itemsThemes"
                      v-model="theme"
                      variant="outlined"
                      :rules="rules(theme,'thème','')"
                      :style="[theme?{'color':'green'}:{'color':'red'}]"
                  ></v-combobox>
              </v-col>

              <v-col  cols="12" md="4" sm="6"
              >
              <v-combobox
                      clearable
                      label="Composition"
                      :items="itemsComposition"
                      v-model="composition"
                      variant="outlined"
                      :rules="rules(composition,'Composition','')"
                      :style="[composition?{'color':'green'}:{'color':'red'}]"
                  ></v-combobox>
              </v-col>

              <v-col  cols="12" md="4" sm="6"
              >
                <v-text-field
                  label="Prix Public TTC"
                  v-model="prixPVC"

                  prefix="€"
                  :rules="rules(prixPVC,'Prix PVC','^[0-9]*$')"
                  :style="[prixPVC?{'color':'green'}:{'color':'red'}]"
                ></v-text-field>
              </v-col>

              <v-col  cols="12" md="4" sm="6"
              >
              <v-combobox
                      clearable
                      label="SousFamille"
                      :items="itemsSousFamille.filter(el=>el.split('')[0]=='F').sort()"
                      v-model="sousFamille"
                      variant="outlined"
                      :rules="rules(sousFamille,'SousFamille','')"
                      :style="[sousFamille?{'color':'green'}:{'color':'red'}]"
                  ></v-combobox>
              </v-col>

              <v-col cols="12" md="4" sm="6"
              >
              <v-combobox
                      clearable
                      label="Lib couleur"
                      :items="itemscouleur"
                      v-model="couleur"
                      variant="outlined"
                      :rules="rules(couleur,'Lib couleur','')"
                      :style="[couleur?{'color':'green'}:{'color':'red'}]"
                      
                  >
                </v-combobox>
              </v-col>

              <v-col cols="12" md="4" sm="6"
              >
              <v-text-field
                  label="Prix Achat"
                  v-model="prixAchat"
                  prefix="€"
                  :rules="rules(prixAchat,'Prix Achat','^[0-9]*[.,]?[0-9]*$')"
                  :style="[prixAchat?{'color':'green'}:{'color':'red'}]"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" sm="6"
              >
              <v-text-field
                  label="QTE"
                  v-model="qteCommande"
                  :rules="rules(qteCommande,'QTE','^[0-9]*$')"
                  :style="[qteCommande?{'color':'green'}:{'color':'red'}]"
                  
              ></v-text-field>
              
              </v-col>
              <v-col  cols="12" md="4" sm="6"
              >
              <v-text-field
                  label="Poids"
                  v-model="poids"
                  prefix="kg"
                  :rules="rules2(poids,'Poids','^[0-9]*[.,]?[0-9]*$')"
              ></v-text-field>
              
              </v-col>
              <v-col  cols="12" md="4" sm="6"
              >
              <v-text-field
                  label="Dimensions"
                  v-model="dimensions" 
                  placeholder="L*H*P"
                  :rules="rules2(dimensions,'Dimensions','^[0-9]*[*]*[0-9]*[*]*[0-9]$')"
              ></v-text-field>
              
              </v-col>
              <v-col  cols="12"  md="4"  sm="6"
              >
              <v-text-field
                  label="Volume"
                  v-model="litrage"
                  prefix="L"
                  :rules="rules2(litrage,'Volume','^[0-9]*[.,]?[0-9]*$')"
              ></v-text-field>
              
              </v-col>
              <v-col  cols="12" md="4"  sm="6"
              >
              <v-text-field
                  label="Fournisseur"
                  v-model="store.state.codeFournisseur.code"
                  :rules="rules(store.state.codeFournisseur.code,'Fournisseur','^[0-9]{6}$')"
                  :disabled="store.state.codeFournisseur.updated"
              ></v-text-field>
              
              </v-col>
              <v-col  cols="11" md="4" sm="6"
              >
              <v-text-field
                  label="Remarque"
                  v-model="remarque"
              ></v-text-field>
              
              </v-col>
              <v-col  cols="12"  md="4"  sm="6"
              >
              
              </v-col>
              <v-col cols="12"  md="4"  sm="6"
              >
              <v-text-field
                  label="Nombre"
                  v-model="nbre"
                  required
                  :rules="rules(nbre,'Nombre','^[0-9]*$')"
                  :style="[nbre?{'color':'green'}:{'color':'red'}]"
              ></v-text-field>
              
              </v-col>
            </v-row>

            <small class="text-caption text-medium-emphasis"> <span style="color:red">*les colonnes rouges sont obligatoires</span></small>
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
              :disabled="!store.state.codeFournisseur.code||prixPVC<=0||prixAchat<=0||!composition||!theme||!marque||!sousFamille||!couleur||nbre<0||!valid?true:false"
              @click="dialog = false;sendArticle()"
              type="submit" 
            ></v-btn>
          </v-card-actions>  
        </v-card>
        
      
    </v-dialog>

  </div>
  </form>
  
</template>
<script setup>
import { ref,computed, onMounted } from 'vue';
import store from './store';
import axios from 'axios'
const props=defineProps({
  terminer:Boolean
})
 let disabled=ref()
 let itemsmarques=computed(()=>{return store.state.marques})
 let itemsThemes=ref(['FRP-Fripe','PTC-Particulier','LUX-Luxe'])
 let itemsComposition=ref(['03-Cuir','06-Synthétique','44-Textile'])
 let itemsSousFamille=ref(['F1A-sac bandoulière',	'F1B-sac porté épaule',	'F1C-sac porté main',	'F1D-sac banane',	'F1E-sac à dos',	'F1F-sac de cérémomie',	'F1G-sac de soirée',	'F2A-porte-monnaie',	'F2B-portefeuille',	'F2C-porte-chéquier',	'F2D-tout-en-un',	'F2E-porte-clefs',	'F2F-porte-cartes',	'F2G-porte-papiers',	'F2H-étui lunettes',	'F2I-étui cigarettes',	'F2K-étui téléphone',	'F2L-trousse',	'F2M-agenda',	'F2N-étui passeport',	'F3A-gants',	'F3B-parapluie',	'F3C-ceinture',	'F3D-foulard',	'F3E-écharpe',	'F3F-chapeau',	'F3G-porte sac',	'F3H-organiseur de sac',	'F3I-coffret bijoux',	'F3J-coffret cadeau',	'F3K-sac provision à roulettes',	'F3L-sac provision',	'F3M-bijoux',	'F3N-bijoux de sac',	'F3O-bandoulière de sac',	'F3P-bonnet',	'F3Q-étole',	'F3R-masque lavable',	'F3S-Coque téléphone',	'F3T-Casquette',	'F3U-Chaine coque téléphone',	'F3V-Bandoulière coque téléphone',	'F3W-Patch',	'F3X-Adaptateur de telephone'])
 let itemscouleur=store.state.itemColors
 let nbre=ref()
 let couleur=ref()
 let sousFamille=ref()
 let marque=ref()
 let theme=ref()
 let composition=ref()
 let prixPVC=ref()
 let prixAchat=ref()
 let remarque=ref()
 let codeFournisseur=computed(()=>{return store.state.codeFournisseur.code})
 let litrage=ref()
 let dimensions=ref()
 let poids=ref()
 let qteCommande=ref(1)
 let cab=ref()
//  console.log(composition.value);
 
  function gererateEAN13(){
    // console.log('test',store.state.cab);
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
      refFourn:  `${prixPVC.value}-${composition.value?composition.value.split('-')[1].substring(0, 1):''}-${sousFamille.value?sousFamille.value.split('-')[0].substring(0,2):''}`,
      nomProduit: `${prixPVC.value}-${composition.value?composition.value.split('-')[1].substring(0, 1):''}-${sousFamille.value?sousFamille.value.split('-')[0].substring(0,2):''}`,
      marque:  marque.value,
      theme:  theme.value,
      composition:  composition.value,
      prixPublicTTC:  prixPVC.value,
      sousFamille:  sousFamille.value,
      libcouleur:  couleur.value,
      prixAchatHT:  prixAchat.value,
      qteCommande:  qteCommande.value,
      poidnet:  poids.value,
      dimensions:  dimensions.value,
      litrage:  litrage.value,
      codeFournisseur:  store.state.codeFournisseur.code,
      remarque:  remarque.value,
      totalBrut:  qteCommande.value&&prixAchat.value?qteCommande.value*prixAchat.value:0,
      coefBrut:  prixAchat.value&&prixPVC.value?Number(prixPVC.value/prixAchat.value).toFixed(2):0,
      totalPVpublic:  qteCommande.value&&prixPVC.value?qteCommande.value*prixPVC.value:0,
      nbre: nbre.value
      
    }
 })

 let valid=ref(true)
  let rules=(value,libelle,reg)=>{
    let regex = new RegExp(reg)
    // console.log(regex);
    
    if (value){
      if(value.toString().match(regex)){
        valid.value=true
        return [true]
      } else{
        valid.value=false
        return [`Le ${libelle} n'est pas en bon format`]
      }
    }
    else{
      valid.value=false
      return [`Vous devez renseigner le ${libelle}`]
    }
      
  }
  let rules2=(value,libelle,reg)=>{
    let regex = new RegExp(reg)
    if (value){
      if(value.toString().match(regex)){
        valid.value=true
        return [true]
      } else{
        valid.value=false
        return [`Le ${libelle} n'est pas en bon format`]
      }
    }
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
    // console.log('updateCAB',store.state.cab);
    // console.log('updateglobalID',store.state.countId);
    
    
  }
  sendGlobalID()
  sendCAB()
  // nbre=''
  // couleur=''
  // sousFamille=''
  // marque=''
  // theme=''
  // composition=''
  // prixPVC=''
  // prixAchat=''
  // remarque=''
  // codeFournisseur=''
  // litrage=''
  // dimensions=''
  // poids=''
  // qteCommande='1'
  // cab=''
 }
 function getID(){  
    let url=    `http://my.edisac.com:8282/apimyedisac/getID`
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
    url: 'http://my.edisac.com:8282/apimyedisac/getID',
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
  const sendArticle=()=>{
    // let data = {article:article.value}
    // console.log(data);
    // console.log(codeFournisseur);
    if(!store.state.codeFournisseur.updated){
      store.commit('updateCodeFournisseur',store.state.codeFournisseur.code)
    }
    let data ={article:{
      pole:'SecondLife',
      refFourn:  `${prixPVC.value}-${composition.value?composition.value.split('-')[1].substring(0, 1):''}-${sousFamille.value?sousFamille.value.split('-')[0].substring(0,2):''}`,
      nomProduit: `${prixPVC.value}-${composition.value?composition.value.split('-')[1].substring(0, 1):''}-${sousFamille.value?sousFamille.value.split('-')[0].substring(0,2):''}`,
      marque:  marque.value,
      theme:  theme.value,
      composition:  composition.value,
      prixPublicTTC:  prixPVC.value,
      sousFamille:  sousFamille.value,
      libcouleur:  couleur.value,
      prixAchatHT:  prixAchat.value,
      qteCommande:  qteCommande.value,
      poidnet:  poids.value,
      dimensions:  dimensions.value,
      litrage:  litrage.value,
      codeFournisseur:  store.state.codeFournisseur.code,
      remarque:  remarque.value,
      totalBrut:  qteCommande.value&&prixAchat.value?qteCommande.value*prixAchat.value:0,
      coefBrut:  prixAchat.value&&prixPVC.value?Number(prixPVC.value/prixAchat.value).toFixed(2):0,
      totalPVpublic:  qteCommande.value&&prixPVC.value?qteCommande.value*prixPVC.value:0,
      nbre: nbre.value 
    }}
    // console.log(data);
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://my.edisac.com:8282/apimyedisac/getArticle',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    return axios.request(config)
    .then((response) => { 
        // console.log(response);
        for(let i=0;i<response.data.length;i++){
          store.commit('addRowArticle',response.data[i])
        }
        nbre=ref()
        couleur=ref()
        sousFamille=ref()
        marque=ref()
        theme=ref()
        composition=ref()
        prixPVC=ref()
        prixAchat=ref()
        remarque=ref()
        codeFournisseur=ref()
        litrage=ref()
        dimensions=ref()
        poids=ref()
        qteCommande=ref(1)
    })
    .catch((error) => {
    console.log(error);
    });
  }

  function getCAB(){  
    let url=    `http://my.edisac.com:8282/apimyedisac/cab`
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
    // console.log('send',data);
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://my.edisac.com:8282/apimyedisac/cab',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    return axios.request(config)
    .then((response) => { 
        console.log(response);
        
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
<style scoped>
.txt-color {
  color: green; /*changes the text color*/
  background-color: blue; /*changes the text background color*/
}
</style>