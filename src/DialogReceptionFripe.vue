<template>
    <form action="" @submit.prevent="sendArticle(nbre)">
      <div class="pa-4 text-center">
      <v-dialog
        v-model="dialog"
        max-width="600"
      >
        <template v-slot:activator="{ props: activatorProps }">
            <!-- <v-icon class="iconplus" icon="mdi-plus" v-bind="activatorProps" ></v-icon> -->
            <v-btn prepend-icon="mdi-plus" v-bind="activatorProps" :disabled="terminer || store.state.articlesFripe.length>0" color="success">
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
                        label="marques"
                        :items="itemsmarques"
                        v-model="marque"
                        variant="outlined"
                        :rules="rules(marque,'marques','-')"
                        :style="[marque?{'color':'green'}:{'color':'red'}]"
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
                        :rules="rules(theme,'thème','-')"
                        :style="[theme?{'color':'green'}:{'color':'red'}]"
                        :disabled="true"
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
                        :rules="rules(composition,'Composition','-')"
                        :style="[composition?{'color':'green'}:{'color':'red'}]"
                    ></v-combobox>
                </v-col>
  
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                  <v-text-field
                    label="Prix Origine d'Achat "
                    v-model="prixAchatOrigine"
                    :disabled="props.ticket?false:true"
                    prefix="€"
                    :rules="rules(prixAchatOrigine,'Prix PVC','^[0-9]*[.,]?[0-9]*$')"
                    :style="[prixAchatOrigine?{'color':'green'}:{'color':'red'}]"
                    @change="calculPrixAchat()"
                  ></v-text-field>
                </v-col>
  
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-combobox
                        clearable
                        label="Sous Famille"
                        :items="itemsSousFamille.filter(el=>el.split('')[0]=='F').sort()"
                        v-model="sousFamille"
                        variant="outlined"
                        :rules="rules(sousFamille,'SousFamille','-')"
                        :style="[sousFamille?{'color':'green'}:{'color':'red'}]"
                    ></v-combobox>
                </v-col>
  
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-combobox
                        clearable
                        label="Lib couleur"
                        :items="itemscouleur"
                        v-model="couleur"
                        variant="outlined"
                        :rules="rules(couleur,'Lib couleur','-')"
                        :style="[couleur?{'color':'green'}:{'color':'red'}]"
                    ></v-combobox>
                </v-col>
  
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-combobox
                    clearable
                    label="Grade"
                    :items="itemsGrade"
                    v-model="grade"
                    :rules="rules(grade,'Grade','-')"
                    :style="[grade?{'color':'green'}:{'color':'red'}]"
                    @change="calculPrixAchat()"
                  ></v-combobox>
                </v-col>
  
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-text-field
                    label="QTE"
                    v-model="qteCommande"
                    :rules="rules(qteCommande,'QTE','^[0-9]*$')"
                    :style="[qteCommande?{'color':'green'}:{'color':'red'}]"
                    :disabled="true"
                ></v-text-field>
                
                </v-col>
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-combobox
                    clearable
                    label="Accessoires"
                    multiple
                    :items="itemsAccessoires"
                    v-model="accessoires"
                  ></v-combobox>
                
                </v-col>
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-text-field
                    label="Poids"
                    v-model="poid"
                    :rules="rules2(poid,'Poids','^[0-9]*[.,]?[0-9]*$')"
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
                    placeholder="L*H*P"
                    :rules="rules2(dimensions,'Dimensions','^[0-9]*[*]*[0-9]*[*]*[0-9]*$')"
                ></v-text-field>
                
                </v-col>
                <v-col
                  cols="12"
                  md="4"
                  sm="6"
                >
                <v-text-field
                    label="Volume"
                    v-model="litrage"
                    :rules="rules2(litrage,'Volume','^[0-9]*[.,]?[0-9]*$')"
                ></v-text-field>
                
                </v-col>

                <v-col
                  cols="12"
                  md="8"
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
                <v-text-field
                    label="Nombre"
                    v-model="nbre"
                    required
                    :rules="rules(nbre,'Nombre','^[0-9]*$')"
                    :style="[nbre?{'color':'green'}:{'color':'red'}]"
                    :disabled="true"
                ></v-text-field>
                
                </v-col>
                <!-- <v-col
                  cols="12"
                  md="6"
                  sm="6"
                >
                <h4 v-if="props.ticket" style="color:green"> Prix Reprise : €{{ calculPrixAchat() }}</h4>
                
                </v-col> -->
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
                 :disabled="(props.ticket&&prixPVC<=0)||!composition||!theme||!marque||!sousFamille||!couleur||nbre<0||!valid?true:false"
                @click="dialog = false;sendArticle(nbre)"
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
  import { ref,computed, } from 'vue';
  import store from './store';
  import axios from 'axios'
  const props=defineProps({
    terminer:Boolean,
    ticket:Boolean
  })
// :disabledd="prixPVC<=0||!composition||!theme||!marque||!sousFamille||!couleur||nbre<0?'disabled':''"
   let nbre=ref(1)
   let itemsmarques=computed(()=>{return store.state.marques})
   let itemsThemes=ref(['PTC-Reprise'])
   let itemsComposition=ref(['03-Cuir','06-Synthétique','44-Textile'])
   let itemsSousFamille=['F1A-sac bandoulière',	'F1B-sac porté épaule',	'F1C-sac porté main',	'F1D-sac banane',	'F1E-sac à dos',	'F1F-sac de cérémomie',	'F1G-sac de soirée',	'F2A-porte-monnaie',	'F2B-portefeuille',	'F2C-porte-chéquier',	'F2D-tout-en-un',	'F2E-porte-clefs',	'F2F-porte-cartes',	'F2G-porte-papiers',	'F2H-étui lunettes',	'F2I-étui cigarettes',	'F2K-étui téléphone',	'F2L-trousse',	'F2M-agenda',	'F2N-étui passeport',	'F3A-gants',	'F3B-parapluie',	'F3C-ceinture',	'F3D-foulard',	'F3E-écharpe',	'F3F-chapeau',	'F3G-porte sac',	'F3H-organiseur de sac',	'F3I-coffret bijoux',	'F3J-coffret cadeau',	'F3K-sac provision à roulettes',	'F3L-sac provision',	'F3M-bijoux',	'F3N-bijoux de sac',	'F3O-bandoulière de sac',	'F3P-bonnet',	'F3Q-étole',	'F3R-masque lavable',	'F3S-Coque téléphone',	'F3T-Casquette',	'F3U-Chaine coque téléphone',	'F3V-Bandoulière coque téléphone',	'F3W-Patch',	'F3X-Adaptateur de telephone']
   let itemscouleur=store.state.itemColors
   let itemsGrade=ref(['A-Excellent état','B-très bon état','C-Bon état'])
   let itemsAccessoires=ref(['Bandoulière', 'Bijoux de sac' , 'Tote bag','Autres','Aucune'])
   let accessoires=ref()
   let grade=ref()
   let couleur=ref()
   let sousFamille=ref()
   let marque=ref()
   let theme=ref('PTC-Reprise')
   let composition=ref()
   let prixPVC=computed(()=>{
    return prixAchat.value&&props.ticket?Number(prixAchat.value*1.8).toFixed(1):0
   })
   let prixAchatOrigine=ref()
   let prixAchat=computed(()=>{
    let prix=0
    if(grade.value&&props.ticket){
      switch (grade.value.split('-')[0].trim()){
        case "A":  prix= prixAchatOrigine.value?Number(Number(prixAchatOrigine.value.toString().replace(',','.'))*0.35).toFixed(1):0
        break
        case "B":  prix= prixAchatOrigine.value?Number(Number(prixAchatOrigine.value.toString().replace(',','.'))*0.30).toFixed(1):0
        break
        case "C": prix= prixAchatOrigine.value?Number(Number(prixAchatOrigine.value.toString().replace(',','.'))*0.25).toFixed(1):0
        break
      }
    }
    return prix
   })

   let remarque=ref()
   let codeFournisseur=ref('951273')
   let litrage=ref()
   let dimensions=ref()
   let poid=ref()
   let qteCommande=ref(1)
   let cab=ref()
  //  console.log(composition.value);
   function gererateEAN13(){
    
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
        refFourn:  `${prixPVC.value}-${composition.value?composition.value.split('-')[1].substring(0, 1):''}-${sousFamille.value?sousFamille.value.split('-')[0].trim():''}`,
        nomProduit: `${prixPVC.value}-${composition.value?composition.value.split('-')[1].substring(0, 1):''}-${sousFamille.value?sousFamille.value.split('-')[0].trim():''}`,
        marque:  marque.value,
        theme:  theme.value,
        grade:  grade.value,
        composition:  composition.value,
        prixPublicTTC:  prixPVC.value,
        sousFamille:  sousFamille.value,
        libCouleur:  couleur.value,
        prixAchatHT:  prixAchat.value,
        qteCommande:  qteCommande.value,
        accessoires:  accessoires.value,
        poidnet:  poid.value,
        dimensions:  dimensions.value,
        litrage:  litrage.value,
        prixAchatOrigine  :props.ticket?Number(prixAchatOrigine.value.toString().replace(',','.')):0,
        codeFournisseur:  codeFournisseur.value,
        remarque:  remarque.value,
        totalBrut:  props.ticket&&qteCommande.value&&prixAchat.value?qteCommande.value*prixAchat.value:0,
        coefBrut:  props.ticket&&prixAchat.value&&prixPVC.value?Number(prixPVC.value/prixAchat.value).toFixed(2):0,
        totalPVpublic:  props.ticket&&qteCommande.value&&prixPVC.value?qteCommande.value*prixPVC.value:0,
        nbre: nbre.value
      }
   })
  //  let sum=(object,value)=>{
  //   let sum=0
  //   for(key in object){
  //     sum=sum+key
  //   }
  //  }
   let valid=ref(true)
  //  :rules="rules(couleur,'Lib couleur','')"
   let rules=(value,libelle,reg)=>{
    let regex = new RegExp(reg)
    // console.log(regex);
    
    if (value){
      if(value.toString().match(regex)){
        valid.value=true
        return [true]
      } else{
        valid.value=false
        if(libelle.match(/(Lib couleur|marques|Grade|Composition)/gmi)){
          return [`Selectionnez ${libelle} de la liste`]
        }else{
          return [`Le ${libelle} n'est pas en bon format`]
        }
        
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
  let prixRepriseHt=ref()
    const calculPrixAchat=()=>{
      return prixAchat.value
      // console.log(prixRepriseHt.value);
      
     }     
            
    async function addArticles(nbre){
  
    await getID()
    await getCAB()
    // console.log('add',article.value);
    for(let i=0 ;i<nbre;i++){
      store.commit('addRowArticle',{...article.value,id:'FRI-'+(store.state.countId++).toString().padStart(6,"0")+couleur.value.split('-')[0],
      cab:gererateEAN13()})
      store.commit('updateglobalID',store.state.countId)
      store.commit('updateCAB',gererateEAN13())
    }

    sendGlobalID()
    sendCAB()
    
    }
    const dialog=ref(false)
    const ordered=(referenced) =>{
      return referenced.sort().reduce(
          (a,b)=>a>b?1:-1
        );
    }

    function getID(){  
    let url=    `http://vps-7154040e.vps.ovh.net:8282/apimyedisac/getID`
    // console.log(url)
    let config = {
    method: 'get',
    url: url
    };
    return   axios.request(config)
    .then((response) => {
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
    url: 'http://vps-7154040e.vps.ovh.net:8282/apimyedisac/getID',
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
    
    let data ={article:article.value}
    // let data ={test:'test',test2:'TEST2'}
    console.log(data);
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://vps-7154040e.vps.ovh.net:8282/apimyedisac/getArticle',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    return axios.request(config)
    .then((response) => { 
        console.log(response);
        for(let i=0;i<response.data.length;i++){
          store.commit('addRowArticle',response.data[i])
        }
        
        
    })
    .catch((error) => {
    console.log(error);
    });
  }



  function getCAB(){  
    let url=    `http://vps-7154040e.vps.ovh.net:8282/apimyedisac/cab`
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
    
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://vps-7154040e.vps.ovh.net:8282/apimyedisac/cab',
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


  
  
  </script>
  