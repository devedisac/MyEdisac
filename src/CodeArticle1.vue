<template>
  <table style="margin-top: -10px;">
      <tbody>
        <tr >
          <td width="100"><v-switch :label="cab?'CAB':'EAN13'" v-model="cab"></v-switch></td>
          <td width="100"></td>
          <td width="200"><v-switch :label="repart?'Répartition':'Stock'" v-model="repart"></v-switch></td>
        </tr>
      </tbody>
  </table>
 
  <table style="margin-top: -30px;">
    <!-- <v-card> -->
      <v-progress-linear v-if="waiting" color="antiquewhite" indeterminate></v-progress-linear>
      <tbody>
        <tr>
          <th width="100"  > Image</th>
          <th>Nom Appel</th>
          <th>Réf fourn</th>
          <th>Désignation</th>
          <th>Collection</th>
          <th>Répart</th>
          <th>Dépot</th>
          <th>Mag</th>
          <th >Prix</th>
        </tr>
        <tr >
          <td  width="100" class="iconplus" @click="dialog=true">
            <v-icon class="iconplus" icon="mdi-plus"  ></v-icon>
          </td>
          <td>{{ props.references[Object.keys(props.references)[0]].reference_y2 }}</td>
          <td><input type="text" style="text-align:center" :value="props.references[Object.keys(props.references)[0]].ref_fourn" @change.prevent="updateReference('ref_fourn',$event.target.value)"/></td>
          <td><input type="text" style="text-align:center" :value="props.references[Object.keys(props.references)[0]].designation" @change.prevent="updateReference('designation',$event.target.value)"/></td>
          <td> 
            <select name="collections" id="collections" v-model="props.references[Object.keys(props.references)[0]].collection" @change.prevent="updatePrix('collection',true)">
              <option  v-for="key in collections">{{key}}</option>
            </select>
          </td>
          <td  class="iconplus" @click="repartDialog=true">
            <v-icon class="iconplus" icon="mdi-plus"  ></v-icon>
          </td>
          <td>{{ sumAD(etabDEPO.etabliss) }}</td>
          <td>{{ sumAD(etabEdiFrNord.etabliss)+sumAD(etabEdiPDC.etabliss)+sumAD(etabEdiBE.etabliss)+sumAD(etabLc.etabliss)+sumAD(etabEtrier.etabliss)   }}</td>
          <td>€<input type="text"
              :value="Number(props.references[Object.keys(props.references)[0]].vte_euro).toFixed(2)" 
              @input="$event.target.value = $event.target.value
                .replace(',', '.')
                .match(/^\d*\.?\d{0,2}/)?.[0] || '';"
              @change="updatePrix('prix', true)" size="5"  />
          </td>
        </tr>
        <tr>
          <td width="100" class="iconrefresh" @click="refreshPrices(store.state.etablissement,store.state.date)">
            <v-icon color="primary" class="iconrefresh" icon="mdi-refresh"  ></v-icon>
          </td>
          <td colspan="20" style="text-align:left">
            <v-chip size="x-small" @click="dialogDimensions=true">{{ props.references[Object.keys(props.references)[0]].dimension }}</v-chip>
            <v-chip  size="x-small"@click="dialogDimensions=true">{{ Number(props.references[Object.keys(props.references)[0]].poidsnet).toFixed(3) }} Kg</v-chip>
            <v-chip v-if="props.references[Object.keys(props.references)[0]].volume" size="x-small"@click="dialogDimensions=true">{{ Number(props.references[Object.keys(props.references)[0]].volume).toFixed(3) }} L</v-chip>
            <span :style="[props.references[Object.keys(props.references)[0]].type_promo=='PBG'?{color:'blue','margin-left': '10px'}:{color:'red','margin-left': '10px'}]">{{ periodProperties }}</span>
          </td>
          <td colspan="20"></td>
        </tr>
        <tr >
          <td rowspan="30" width="100" valign="top" ><img style="border: 0.1em  solid lightgrey"  @click="ouvrirPopUpPhotos()"  :src="`${photo_name.photo?'https://www.edisac.com/images/article_la/'+photo_name.photo:(props.references[Object.keys(props.references)[0]].reference_y2.match(/^FRI-/)?'https://www.edisac.com/images/photolib_la/Header-com_mb.jpg':'https://www.edisac.com/images/article_la/nopic2.gif')}`" alt="Italian Trulli" max-width="200px" width="100%" height="100%">
              <v-btn   
                color="primary" 
                v-if="isChanged.promo||isChanged.prixBase||isChanged.fiche"
                @click="validerPromo()" 
                size="large" 
                rounded="0" 
                variant="text"
                density="compact">
                Valider
            </v-btn> 
          </td>
          <td colspan="20">
            <table>
              <tbody class="tableArticle">
                <tr style="border-bottom: 0.1em  solid;border-color:lightgrey ;">
                  <th width="90"> couleur</th>
                  <th width="40">taille</th>
                  <th width="60">Prix</th>
                  <th width="50" v-if="!visiblefunction&&!visible">Promo</th>
                  <th width="40" v-if="visiblefunction||visible">Remise</th>
                  <th width="60" v-if="visiblefunction||visible">Type</th>
                  <th width="50" v-if="visiblefunction||visible">Promo</th>
                  <th width="50" >Collec.</th>
                  <th class="filiale" @click="getReliquat()" title="Afficher les compteurs de la référence">Info</th>
                  <th width="40" class="filiale"  v-for="el in etabDEPO.etabliss " :key="el"><span>{{ el }}</span></th>
                  <th width="40" class="filiale" v-if="!['DEPO','DWEB'].find(el=>el==store.state.etablissement)" ><span>{{ store.state.etablissement }}</span></th>
                  <th width="50" class="filiale" @click="edisacFrance()"><span >France</span></th>
                  <th class="etabclass"  v-if="edisacFranceCol"   v-for="el in etabEdiFrNord.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                  <th class="etabclass"  v-if="edisacFranceCol"   v-for="el in etabEdiPDC.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacBelgique()"><span >Belgique</span> </th>
                  <th class="etabclass"  v-if="edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacLongchamp()"><span >Longchamp</span> </th>
                  <th class="etabclass"  v-if="etabLcCol"   v-for="el in etabLc.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacEtrier()"><span >Etrier</span> </th>
                  <th class="etabclass"  v-if="etabEtrierCol"   v-for="el in etabEtrier.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacReflex()"><span >Reflex</span> </th>
                  <th class="etabclass"  v-if="etabReflexCol"   v-for="el in etabReflex.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacAD()"><span >AD</span> </th>
                  <th class="etabclass"  v-if="etabADCol"   v-for="el in etabAD.etabliss.filter(el=>el!=store.state.etablissement) " :key="el"> {{ el }}</th>
                </tr>
                  <Color  
                    v-for="article in ordered(references)" 
                    :article 
                    :col 
                    :cab 
                    :repart 
                    v-model="visible" 
                    :visiblefunction 
                    @isChangedCol="(value)=>{isChanged=value}"
                    @photo_name="(name)=>{photo_name=name}"
                  >
                  </Color>
                  
              </tbody>
            </table> 
          </td>
        </tr>
      </tbody>
    <!-- </v-card> -->
    </table>
      <Repartition v-if="repartDialog"
      :article="props.references[Object.keys(props.references)[0]]"
      v-model="repartDialog"
      :articleRepart="{type:'ref'}"
      ></Repartition>
      <v-dialog
        v-model="dialog"
        max-width="600"
      ><v-card
          title="Fiche Article"
        ><v-card-text>
            <v-row dense>
              <v-col cols="12"  md="4" sm="6">
                <v-text-field 
                  label="Acheteur"
                  v-model="acheteur"
                  density="compact" variant="outlined"
                ></v-text-field>
              </v-col>
              <v-col  cols="12"  md="4"  sm="6">
                <v-text-field  label="Pôle"    v-model="pole" density="compact" variant="outlined"
                ></v-text-field>
              </v-col>
              <v-col  cols="12"  md="4"  sm="6">
                <v-text-field
                  label="Code dounier"
                  v-model="douanier"
                  density="compact" variant="outlined"
                ></v-text-field>
              </v-col>
              <v-col  cols="12" md="4"  sm="6">
                <v-combobox
                    label="Composition"
                    :items="store.state.composition"
                    v-model="composition"
                    variant="outlined"
                    density="compact"
                    @dblclick="addData('products-statistics/v1/1/values','statisticId','1')"
                ></v-combobox>
              </v-col>
              <v-col cols="12"  md="4" sm="6">
                <v-text-field
                  label="Pays"
                  v-model="pays"
                  density="compact" variant="outlined"
                ></v-text-field>
              </v-col>
              <v-col  cols="12"  md="4" sm="6">
                <v-text-field
                  label="Fournisseur"
                  v-model="fournisseur"
                  density="compact" variant="outlined"
                ></v-text-field>
              </v-col>
              <v-col  cols="12"  md="4"  sm="6">
                
              <!-- <v-text-field
                  label="Code Thème"
                  v-model="codeTheme"
                  density="compact" variant="outlined"
                ></v-text-field> -->
                <v-combobox
                    label="Code Thème"
                    :items="store.state.themes.filter(el=>el.split('|')[1].trim()==codemarque).map(el=>el=el.split('|')[0].trim())"
                    v-model="codeTheme"
                    variant="outlined"
                    density="compact"
                    @dblclick="addData('products-user-defined-tables/v1/1/values','tableId','2')"
                ></v-combobox>
              </v-col>
              <v-col cols="12" md="4"  sm="6">
                <v-combobox
                    label="Code marque"
                    :items="store.state.marques"
                    v-model="codemarque"
                    variant="outlined"
                    density="compact"
                    @dblclick="addData('products-user-defined-tables/v1/1/values','tableId','1')"
                ></v-combobox>
              </v-col>
              <v-col cols="12" md="4" sm="6">
                <v-text-field label="Prix Achat" v-model="PrixAchat" density="compact" variant="outlined"></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" md="6" sm="6">
                  <v-btn color="red" v-if="articleInSolde().cond"
                    @click="articleInSolde().type.match(/sol/)?dialogSolde=true:deletePromo();dialogFinale=true"
                  >Supprimer promo</v-btn>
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
    <!-- </div> -->

    <!-- <div class="text-center pa-4"> -->
      <v-dialog v-model="dialogFinale" width="auto">
        <v-card max-width="400" prepend-icon="$error"
        :text="`La référence ${props.references[Object.keys(props.references)[0]].reference_y2} a été supprimé de la promotion ${props.references[Object.keys(props.references)[0]].type_promo}`"
        title="Supression promo"
        >
        <template v-slot:actions>
          <v-btn class="ms-auto" text="OK" @click="dialogFinale = false"></v-btn>
        </template>
        </v-card>
      </v-dialog>
      <v-dialog v-model="dialogSolde" width="auto">
        <v-card max-width="400" prepend-icon="$error"
        :text="`La référence ${props.references[Object.keys(props.references)[0]].reference_y2} est en solde, selectionnez les démarques à suprrimer SVP!`"
        title="Suppression soldes"
        >
        <v-row>
            <v-checkbox label="VP" v-model="vp" style="margin-left: 20%;" ></v-checkbox>
            <v-checkbox label="D1" v-model="d1"  ></v-checkbox>
            <v-checkbox label="D2" v-model="d2" ></v-checkbox> 
            <v-checkbox label="D3" v-model="d3" ></v-checkbox>
            <v-checkbox label="OT" v-model="ot" ></v-checkbox>
        </v-row>
        <template v-slot:actions>
            <v-btn color="red" text="Annuler" @click="dialogSolde = false;dialogFinale=false"></v-btn>
            <v-btn color="green" text="Valider" @click="deletePromo();dialogSolde = false;dialogFinale=true"></v-btn>
        </template>
        </v-card>
      </v-dialog>
      <v-dialog v-model="dialogDimensions" width="auto">
        <v-card max-width="400" prepend-icon="$error"
        
        title="Dimensions"
        ><form action="" @submit.prevent="validerArticles()">
          <v-card-text>
            <v-row>
              <v-col >
                <v-text-field 
                  clearable 
                  type="text" 
                  v-model="props.references[Object.keys(props.references)[0]].dimension"
                  label="Dimensions" 
                  density="compact"
                  variant="outlined"
                  placeholder="L*H*P"
                  :rules="rules2(props.references[Object.keys(props.references)[0]].dimension,'Dimensions','^\\d+(?:\\.\\d+)?\\*\\d+(?:\\.\\d+)?(?:\\*\\d+(?:\\.\\d+)?)?$')"
                  @change.prevent="updateReference('dimension',$event.target.value)" 
              >
              </v-text-field>
              </v-col>
            </v-row>
            <v-row>
                <v-col >
              <v-text-field 
                  clearable 
                  type="number" 
                  v-model="props.references[Object.keys(props.references)[0]].poidsnet"
                  label="Poids" 
                  density="compact"
                  variant="outlined"
                  placeholder="0.00"
                  prefix="Kg"
                  :rules="rules2(props.references[Object.keys(props.references)[0]].poidsnet,'Poids','^[0-9]*[.,]?[0-9]*$')"
                  @change.prevent="updateReference('poidsnet',$event.target.value)" 
              >
              </v-text-field>
              </v-col>
           
              <v-col >
              <v-text-field 
                  clearable 
                  type="number" 
                  v-model="props.references[Object.keys(props.references)[0]].volume"
                  label="Volume" 
                  density="compact"
                  variant="outlined"
                  prefix="L"
                  placeholder="0.00"
                  :rules="rules2(props.references[Object.keys(props.references)[0]].volume,'Volume','^[0-9]*[.,]?[0-9]*$')"
                  @change.prevent="updateReference('volume',$event.target.value)"
              >
              </v-text-field>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="red" text="Annuler" variant="plain" @click="dialogSolde = false;dialogDimensions=false"></v-btn>
            <v-btn :disabled="!valid" color="green" text="Valider" variant="plain" @click="isChanged.dimensions=true;validerArticles();showSnackbar(`Les dimensions de la référence ${props.references[Object.keys(props.references)[0]].reference_y2} ont été modifiés`, 'success');dialogDimensions = false"></v-btn>
          </v-card-actions>
        </form>
        </v-card>
      </v-dialog>
      <InfosQuantities v-if="qteDialog"
        :productData
        :article="props.references[Object.keys(props.references)[0]]"
        :storeOptions
        :type="{type:'reference'}"
        v-model="qteDialog"
      >

      </InfosQuantities>
      <v-dialog v-model="allColors.validation" width="auto">
        <v-card max-width="500" prepend-icon="mdi-percent"
        title="Modification prix de base"
        >
        <v-card-text>
          <div v-if="allColors.type=='prix'&&allColors.prix<=0">
              <p>Veuillez saisir un prix supérieur à <b>0 €</b></p>
          </div >
          <div v-if="allColors.type=='prix'&&allColors.prix>0">>
            <p>Vous êtes en train d'appliquer le prix de <b>{{allColors.prix}} €</b> à toutes les couleurs de la référence <b>{{allColors.reference}}</b></p>
            <p>Souhaitez-vous confirmer cette modification ?</p>
          </div>
          <div v-if="allColors.type=='collection'">>
            <p>Vous êtes en train d'appliquer le collection <b>{{allColors.collection}}</b> à toutes les couleurs de la référence <b>{{allColors.reference}}</b></p>
            <p>Souhaitez-vous confirmer cette modification ?</p>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-btn color="warning" :text="`${allColors.type=='prix'&&allColors.prix>0?'Non':'OK'}`" @click="allColors.validation = false"></v-btn>
          <v-btn v-if="allColors.type=='collection'" :loading="isChanged.fiche" color="green" text="Oui" @click="updatePrix('collection',false)"></v-btn>
          <v-btn v-if="allColors.type=='prix'&&allColors.prix>0" :loading="isChanged.prixBase" color="green" text="Oui" @click="updatePrix('prix',false)"></v-btn>
        </v-card-actions>
        </v-card>
      </v-dialog>
      <v-snackbar
        v-model="snackbar"
        :color="snackbarColor"
        timeout="2000"
        location="top"
      >
        {{ snackbarMessage }}
        <template v-slot:actions>
          <v-btn color="white" variant="text" @click="snackbar = false">
            Fermer
          </v-btn>
        </template>
      </v-snackbar>
      <PhotosFripe v-if="popupVisible"
      v-model="popupVisible"
      :article="props.references[Object.keys(props.references)[0]]"
      :photosTab="photosFripe"
      ></PhotosFripe>
      <AjoutData v-if="dialogAjoutData"
        v-model="dialogAjoutData"
        :typeDataToAdd="typeDataToAdd"
        :codemarque>
      </AjoutData>
  
</template>
  <script setup>
  import {onMounted,computed, ref, watch, toRefs,onUpdated} from 'vue'
  import Color from './Color.vue';
  import store from './store'
  import Repartition from './components/Repartition.vue'
  import InfosQuantities from './components/InfosQuantities.vue'
  import PhotosFripe from './components/PhotosFripe.vue'
  import axios from 'axios'
  import AjoutData from './components/AjoutData.vue';
  let isChanged=ref({
    promo:false,
    repart:false,
    fiche:false,
    dimensions:false,
    prixBase:false
  })
  let dialogAjoutData=ref(false)
  let typeDataToAdd=ref('')
  let imageDialog=ref()
  let allColors=ref({type:'',
        collection:'',
        prix:'',
        validation:false,
        reference:''})
  const cab=ref(false)
  const dialog=ref(false)
  const repart=ref(false)
  const dialogFinale=ref(false)
  const PrixAchat=ref('')
  let vp=ref(false)
  let d1=ref(false)
  let d2=ref(false)
  let d3=ref(false)
  let ot=ref(false)
  let dialogDimensions=ref(false)
  let dialogSolde=ref(false)
  const props= defineProps({
    references:Object
  })
  const getCurrentPhotoName = () => {
    if (!props.references) return ''
    const firstKey = Object.keys(props.references)[0]
    // return {props.references[firstKey]?.photo_name || ''
    return {couleur:`${props.references[firstKey].code_couleur} - ${props.references[firstKey].couleur}`,photo:props.references[firstKey].photo_name}
  }
  async function addData(url,tableId,id){
    typeDataToAdd.value={
      id      : id,
      tableId : tableId,
      url     : url
    }
    dialogAjoutData.value=true
  }
  const photo_name = ref(getCurrentPhotoName())

  // Watcher pour synchroniser
  watch(() => props.references, () => {
    photo_name.value = getCurrentPhotoName()
  }, { deep: true })
  const ordered=(referenced) =>{
    return Object.keys(referenced).sort().reduce(
        (obj, key) => { 

          obj[key] = referenced[key]; 
          return obj;
        }, 
        {}
      );
  }
  let photosFripe=ref({
    photos:[],
    firstPhoto:'',
    PhotosCount:0
  })
  const popupVisible = ref(false)
  let srcImage=ref()
  const ouvrirPopUpPhotos = async () => {
    if(!props.references[Object.keys(props.references)[0]].reference_y2.match(/FRI/gmi)&&photo_name.value.photo!=''){
      let photosTab=[...new Set(
            Object.values(props.references)
                .map(ref => ref={couleur : `${ref.code_couleur} - ${ref.couleur}`,photo:ref.photo_name})
                .filter(code => code && code.photo.trim() !== '')
        )];
      srcImage.value=`https://www.edisac.com/images/article_la/${photo_name.value.photo}` 
      photosFripe.value={
        photos:photosTab,
        firstPhoto:{couleur : photo_name.value.couleur,photo:photo_name.value.photo},
        srcImage:srcImage.value,
        PhotosCount:photosTab.length,
        index: photosTab.findIndex(el => el.photo === photo_name.value.photo)
      }
      popupVisible.value=true
    }else if(props.references[Object.keys(props.references)[0]].reference_y2.match(/FRI/gmi)) {
      getPhotos(props.references[Object.keys(props.references)[0]].codebarre)
    }
  }
  async  function getPhotos (){
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: 'https://my.edisac.com/api/photos_article_fripe',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
      },
      params : {codebarre:props.references[Object.keys(props.references)[0]].codebarre}
    }

    return axios.request(config)
    .then((response) => { 
      // console.log(response.data);
      
        if(response.data.PhotosCount>0){

          photosFripe.value=response.data
          popupVisible.value=true
        }
        
    })
    .catch((error) => {
    //console.log(error);
    });
  }
  let articleInSolde=()=>{
    let cond={cond:false,type:''}
    for (let i in props.references){
      if(props.references[i].type_promo.match(/sol/gmi)){        
        cond={cond:true,type:'solde'}
        return cond
      }
      if(props.references[i].type_promo!=''){
        cond={cond:true,type:props.references[i].type_promo}
        return cond
      }
    } 
    return cond
  }
  const sumAD=(depo)=>{
    let sum=0
    for(let dep in depo){
      for (let cab in props.references) {
          sum=sum+(props.references[cab].stock[depo[dep]]?Number(props.references[cab].stock[depo[dep]]):0)
      }
    }
    return sum
  }
  let visible=defineModel(false)

  let visiblefunction=computed(()=>{
      let cond=false
      for(let key in props.references)
      { if(props.references[key].type_promo!=''){
        return cond=true
        }
      }
      
      return cond
  })
  const etabDEPO=ref({filliale:'DEPOT', etabliss:['DEPO','DWEB']})
  const etabAD=ref({filliale:'AD', etabliss:['DEFEC','DEPAD','LITIG','NEGO','PHOTO','RECEP','TRANS','NGEXT']})
  const etabReflex=ref({filliale:'Reflex', etabliss:['WEDI','WEBE','WENL','WETR','WOOM','WCAM','WAMZ']})
  const etabEtrier= ref({filliale:'Etrier', etabliss:['CA24','VX05','PR25']})
  const etabEdiBE=ref({filliale:'Edisac Belgique', etabliss:['BR08','NP19','GE22','OO10']})
  const etabEdiFrNord=ref({filliale:'Edisac Nord', etabliss:['DK03','MN01','EN11','FT04','LI02','RO06',]})
  const etabEdiPDC=ref({filliale:'Edisac PDC', etabliss:['AR09','CO18','HB21']})
  const etabLc=ref({filliale:'Lonchamp', etabliss:['LO07']})
  const edisacFranceCol=ref(false)
  const edisacBelgiqueCol=ref(false)
  const etabLcCol=ref(false)
  const etabReflexCol=ref(false)
  const etabEtrierCol=ref(false)
  const etabADCol=ref(false)
  let loading=ref(false)

  const acheteur=ref(props.references[Object.keys(props.references)[0]].acheteur)
  const pole=ref(props.references[Object.keys(props.references)[0]].pole)
  const douanier=ref(props.references[Object.keys(props.references)[0]].code_catdouanie)
  const codeTheme=ref(props.references[Object.keys(props.references)[0]].code_theme)
  const pays=ref(props.references[Object.keys(props.references)[0]].code_paysorigine)
  const composition=ref(props.references[Object.keys(props.references)[0]].code_composition)
  const fournisseur=ref(props.references[Object.keys(props.references)[0]].code_fourn)
  const codemarque=ref(props.references[Object.keys(props.references)[0]].code_marque)
    

  const collectionRef=ref(props.references[Object.keys(props.references)[0]].collection)
  let col=ref({
    'edisacFranceCol':edisacFranceCol,
    'edisacBelgiqueCol':edisacBelgiqueCol,
    'etabLcCol':etabLcCol,
    'etabReflexCol':etabReflexCol,
    'etabEtrierCol':etabEtrierCol,
    'etabADCol':etabADCol
  }
      
      
    )
  const edisacBelgique=()=>{
    edisacBelgiqueCol.value=!edisacBelgiqueCol.value
    edisacFranceCol.value=false
    etabLcCol.value=false
    etabEtrierCol.value=false
    etabReflexCol.value=false
    etabADCol.value=false
  }
  const edisacFrance=()=>{
    edisacFranceCol.value=!edisacFranceCol.value
    etabLcCol.value=false
    etabEtrierCol.value=false
    etabReflexCol.value=false
    edisacBelgiqueCol.value=false
    etabADCol.value=false
  }
  const edisacLongchamp=()=>{
    etabLcCol.value=!etabLcCol.value
    etabEtrierCol.value=false
    etabReflexCol.value=false
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
    etabADCol.value=false
  }
  const edisacEtrier=()=>{
    etabEtrierCol.value=!etabEtrierCol.value
    etabReflexCol.value=false
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
    etabLcCol.value=false
    etabADCol.value=false
    
  }
  const edisacReflex=()=>{
    etabReflexCol.value=!etabReflexCol.value
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
    etabLcCol.value=false
    etabEtrierCol.value=false
    etabADCol.value=false
    
  }
  const edisacAD=()=>{
    etabADCol.value=!etabADCol.value
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
    etabLcCol.value=false
    etabEtrierCol.value=false
    etabReflexCol.value=false
    
  }
  let valid=ref(true)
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

  let collections=ref([`${collectionRef}`,'E23','E24','E25','E26','E27','H23','H24','H25','H26','H27','R23','R24','R25','R26','R27'].filter(el=>el!=collectionRef))

  
  // watch(collectionRef,(newcol,oldcol)=>{
  //     store.commit('updateIsChangedCol',{key:'ficheArticle',value:true})
  //     let referenceCol=props.references[Object.keys(props.references)[0]]
  //     let articlesTab=store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]
  //     for(let key in articlesTab){
  //       if(store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][key].collection==oldcol){
  //         store.commit('updateCollection',{'referenceCol':referenceCol,'key':key,'collection':{newcol,oldcol}})
  //       }
  //     } 
  // })
  const snackbar = ref(false)
  const snackbarMessage = ref('')
  const snackbarColor = ref('success')
  const showSnackbar = (message, color = 'success') => {
    snackbarMessage.value = message
    snackbarColor.value = color
    snackbar.value = true
  }
  async function validerPromo(){
    loading.value=true
    await validerArticles ()
    showSnackbar(`La reférence ${props.references[Object.keys(props.references)[0]].reference_y2} a été modifié`, 'success')
  }
  async function validerArticles () {
    let referenceCol=props.references[Object.keys(props.references)[0]]
    let data = {articles:{...store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]},isChanged:isChanged.value,user:store.state.user}
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://my.edisac.com/api/articles',
    // url: 'http://localhost:8282/apimyedisac/articles',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
    },
    data : data
    }
    return axios.request(config)
    .then(() => { 
      isChanged.value={
        promo:false,
        repart:false,
        fiche:false,
        dimensions:false,
        prixBase:false
      }
    })
    .catch((error) => {
    });
  }

  const updatePrix= async (type,validation)=>{
    
    
    let referenceCol=props.references[Object.keys(props.references)[0]]
    if(validation){
      allColors.value={
        type:type,
        collection:referenceCol.collection,
        prix:referenceCol.vte_euro,
        validation:validation,
        reference:referenceCol.reference_y2
      }
      // console.log(allColors.value);
    }else{
      if(type=='prix'){
        store.commit('updateIsChangedCol',{key:'prixBase',value:true})
        let oldPrix=referenceCol.vte_euro
        let newPrix=referenceCol.vte_euro
        let articlesTab=store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]
        for(let key in articlesTab){
          if(type=='prix') store.commit('updatePrix',{'referenceCol':referenceCol,'key':key,'prix':{oldPrix,newPrix}})
        } 
        isChanged.value.prixBase=true 
        await validerArticles()
        loading.value=false
        allColors.value.validation=validation
        showSnackbar(`Le prix de la référence ${referenceCol.reference_y2} a été modifié`, 'success')
      }
      if(type=='collection'){
        updateReference('collection',referenceCol.collection)
        isChanged.value.fiche=true 
        await validerArticles()
        loading.value=false
        allColors.value.validation=validation
        showSnackbar(`La référence ${referenceCol.reference_y2} a été modifié`, 'success')
      }
    }
   
    
    
  }
  const updateReference=(champs,value)=>{
    // store.commit('updateIsChangedCol',{key:'ficheArticle',value:true})
    let referenceCol=props.references[Object.keys(props.references)[0]]
    let articlesTab=store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]
    for(let key in articlesTab){
      store.commit('updateReference',{'referenceCol':referenceCol,'key':key,'data':{champs,value}})
    }  
  }

  let repartDialog=ref(false)
  const deletePromo= async ()=>{
    let solde=(vp.value||d1.value||d2.value||d3.value||ot.value)?{vp:vp.value?'vp':false,d1:d1.value?'d1':false,d2:d2.value?'d2':false,d3:d3.value?'d3':false,ot:ot.value?'ot':false}:false
    let data = {articles:props.references,solde:solde,user:store.state.user}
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
      if(response){
        store.commit('deletePromo',{marque:props.references[Object.keys(props.references)[0]].code_marque,theme:props.references[Object.keys(props.references)[0]].code_theme,reference:props.references[Object.keys(props.references)[0]].reference_y2})
        vp.value=false;
        d1.value=false;
        d2.value=false;
        d3.value=false;
        ot.value=false;
      }    
    })
    .catch((error) => {
    //console.log(error);
    });
  }
  // async function getBarCodes(){
  //   let barCodes=''
  //   for (let barcode in props.references ){
  //     barCodes=barCodes+`&barcodes=${props.references[barcode].codebarre}`
  //   }
  //   return barCodes
  // }
  
  // async function refreshPrices(etablissement,date){
  //   periodProperties.value=''
  //   // isChanged.value.promo=false
  //   let referenceCol= props.references[Object.keys(props.references)[0]]
  //   let config = {
  //     method: 'get',
  //     maxBodyLength: Infinity,
  //     url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement}/selling-prices/v1?taxExcluded=false&date=${date}${ await getBarCodes()}`, //
      
      
  //     headers: { 
  //       'Authorization': `Bearer ${store.state.user.token_y2}`, 
  //       'Content-Type': 'application/json'
  //     }
  //   };
  //   axios.request(config)
  //   .then((response) => {
  //     for( let price in response.data.prices){
  //       if(response.data.prices[price].unitPrice.base!=response.data.prices[price].unitPrice.current){
  //         store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].prix_promo=response.data.prices[price].unitPrice.current.toFixed(1)
  //         store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].type_promo=response.data.prices[price].periodId
  //         store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].vte_euro=response.data.prices[price].unitPrice.base.toFixed(3)
  //         refreshPeriodePromoUnit(etablissement,response.data.prices[price].periodId)
          
          
  //       }else{
  //         store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].prix_promo=0
  //         store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].type_promo=''
  //         store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][response.data.prices[price].barcode].vte_euro=response.data.prices[price].unitPrice.base.toFixed(3)
  //       }
  //     }
  //   })
  //   .catch((error) => {
  //     //console.log(error);
  //   })  
  //   // console.log(store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]);
    
  // }
  let productData=ref(null)
  let storeOptions=ref(null)
  let qteDialog = ref(false)
  async function groupById(data) {
    const groupedMap = new Map();
    
    data.forEach(item => {
        // Extraire l'ID principal (avant le premier espace ou caractère spécial)
        const mainId = item.id.split(/\s+/)[0]; // Prend la première partie avant l'espace
        
        // Si l'ID n'existe pas encore, on le crée
        if (!groupedMap.has(mainId)) {
            groupedMap.set(mainId, {
                id: mainId,
                stores: []
            });
        }
        
        const groupedItem = groupedMap.get(mainId);
        
        // Parcourir les stores de l'item courant
        item.stores.forEach(store => {
            // Chercher si ce store existe déjà dans l'item groupé
            let existingStore = groupedItem.stores.find(s => s.id === store.id);
            
            if (!existingStore) {
                // Si le store n'existe pas, on le crée
                existingStore = {
                    id: store.id,
                    warehouses: []
                };
                groupedItem.stores.push(existingStore);
            }
            
            // Parcourir les warehouses du store
            store.warehouses.forEach(warehouse => {
                // Chercher si ce warehouse existe déjà
                let existingWarehouse = existingStore.warehouses.find(w => w.id === warehouse.id);
                
                if (!existingWarehouse) {
                    // Si le warehouse n'existe pas, on le crée
                    existingWarehouse = {
                        id: warehouse.id,
                        quantities: {}
                    };
                    existingStore.warehouses.push(existingWarehouse);
                }
                
                // Additionner les quantités
                Object.keys(warehouse.quantities).forEach(key => {
                    const value = warehouse.quantities[key];
                    if (value !== 0) { // Optionnel : ignorer les zéros
                        existingWarehouse.quantities[key] = (existingWarehouse.quantities[key] || 0) + value;
                    }
                });
            });
        });
    });
    
    // Convertir la Map en tableau
    // console.log(Array.from(groupedMap.values()));
    return Array.from(groupedMap.values())[0];
  }
  async function groupByIdReplenishment(data) {
    const groupedMap = new Map();
    
    data.forEach(item => {
        // Extraire l'ID principal (avant le premier espace ou caractère spécial)
        const mainId = item.id.split(/\s+/)[0]; // Prend la première partie avant l'espace
        
        // Si l'ID n'existe pas encore, on le crée
        if (!groupedMap.has(mainId)) {
            groupedMap.set(mainId, {
                id: mainId,
                stores: []
            });
        }
        
        const groupedItem = groupedMap.get(mainId);
        
        // Parcourir les stores de l'item courant
        item.stores.forEach(store => {
            // Chercher si ce store existe déjà dans l'item groupé
            let existingStore = groupedItem.stores.find(s => s.id === store.id);
            
            // if (!existingStore) {
            //     // Si le store n'existe pas, on le crée
            //     existingStore = {
            //         id: store.id,
            //         warehouses: []
            //     };
            //     groupedItem.stores.push(existingStore);
            // }
            
            // Parcourir les warehouses du store
            store.warehouses.forEach(warehouse => {
                // Chercher si ce warehouse existe déjà
                for(const store of response.data[0].stores) {

                
                  const warehouse = store.warehouses?.[0]?.replenishment;
                  if(!warehouse) continue;
                  if(store.id === 'DEPO') {
                      if(fieldMap.has('DMIN')) fieldMap.get('DMIN').value = warehouse.minimumInventoryQuantity;
                      if(fieldMap.has('DMAX')) fieldMap.get('DMAX').value = warehouse.maximumInventoryQuantity;
                  } else if(fieldMap.has(store.id)) {
                      fieldMap.get(store.id).value = warehouse.minimumInventoryQuantity!=0?warehouse.minimumInventoryQuantity:null;
                  }
              }
                
                
                let existingWarehouse = existingStore.warehouses.find(w => w.id === warehouse.id);
                if (!existingWarehouse) {
                    // Si le warehouse n'existe pas, on le crée
                    existingWarehouse = {
                        id: warehouse.id,
                        replenishment: {}
                    };
                    existingStore.warehouses.push(existingWarehouse);
                }
                // Additionner les quantités
                Object.keys(warehouse.replenishment).forEach(key => {
                    const value = warehouse.replenishment[key];
                    if (value !== 0) { // Optionnel : ignorer les zéros
                        existingWarehouse.replenishment[key] = (existingWarehouse.replenishment[key] || 0) + value;
                    }
                });
            });
        });
    });
    
    // Convertir la Map en tableau
    // console.log(Array.from(groupedMap.values()));
    return Array.from(groupedMap.values())[0];
  }
  const getReliquat = async () => {
    try {
        // Récupérer tous les codes-barres depuis l'objet
        const allBarcodes = [...new Set(
            Object.values(props.references)
                .map(ref => ref.codebarre)
                .filter(code => code && code.trim() !== '')
        )];
        
        if (allBarcodes.length === 0) {
            console.warn('Aucun code-barres valide à rechercher');
            return;
        }
        
        // Découper en lots de 20
        const chunkSize = 20;
        const barcodeChunks = [];
        for (let i = 0; i < allBarcodes.length; i += chunkSize) {
            barcodeChunks.push(allBarcodes.slice(i, i + chunkSize));
        }
        
        // console.log(`Total: ${allBarcodes.length} codes-barres, ${barcodeChunks.length} requête(s) à effectuer`);
        
        // Exécuter toutes les requêtes en parallèle
        const allResponses = await Promise.all(
            barcodeChunks.map(chunk => 
                axios.get('/cegid-api/Y2/98661025_001_PROD/api/inventory-quantities/v1', {
                    params: {
                        fields: 'Quantities',
                        barcodes: chunk
                    },
                    headers: {
                        'Authorization': `Bearer ${store.state.user.token_y2}`,
                        'Content-Type': 'application/json'
                    }
                })
            )
        );
        
        // Fusionner toutes les données reçues
        const mergedData = allResponses.flatMap(response => response.data || []);
        
        if (mergedData.length > 0) {
            productData.value = await groupById(mergedData);
            storeOptions.value = productData.value.stores.map(store => `${store.id}`);
            qteDialog.value = true;
        } else {
            console.info('Aucune donnée trouvée pour ces codes-barres');
        }
        
    } catch (error) {
        console.error('Erreur lors de la récupération des reliquats:', error);
    }
  }
  const getRepartition = async () => {
    try {
        // Récupérer tous les codes-barres depuis l'objet
        const allBarcodes = [...new Set(
            Object.values(props.references)
                .map(ref => ref.codebarre)
                .filter(code => code && code.trim() !== '')
        )];
        
        if (allBarcodes.length === 0) {
            console.warn('Aucun code-barres valide à rechercher');
            return;
        }
        
        // Découper en lots de 20
        const chunkSize = 20;
        const barcodeChunks = [];
        for (let i = 0; i < allBarcodes.length; i += chunkSize) {
            barcodeChunks.push(allBarcodes.slice(i, i + chunkSize));
        }
        
        // Exécuter toutes les requêtes en parallèle
        const allResponses = await Promise.all(
            barcodeChunks.map(chunk => 
                axios.get('/cegid-api/Y2/98661025_001_PROD/api/inventory-quantities/v1', {
                    params: {
                        fields: 'Replenishment',
                        barcodes: chunk
                    },
                    headers: {
                        'Authorization': `Bearer ${store.state.user.token_y2}`,
                        'Content-Type': 'application/json'
                    }
                })
            )
        );
        
        // Fusionner toutes les données reçues
        const mergedData = allResponses.flatMap(response => response.data || []);
        
        if (mergedData.length > 0) {
          // console.log(mergedData);
          refreshRepart(props.references,mergedData)
            // productData.value = await groupById(mergedData);
            // storeOptions.value = productData.value.stores.map(store => `${store.id}`);
            // qteDialog.value = true;
        } else {
            console.info('Aucune donnée trouvée pour ces codes-barres');
        }
        
    } catch (error) {
        console.error('Erreur lors de la récupération des reliquats:', error);
    }
  }
      async function refreshRepart(reference,data) {
        const referenceCol = reference[Object.keys(reference)[0]];
        for (const barCode in data) {
            // console.log(data[barCode]);
            
            const entry = data[barCode];
            const articleRepart = {};

            for (const storeEntry of entry.stores ?? []) {
              // console.log(storeEntry.warehouses[0].replenishment.minimumInventoryQuantity);
                if(storeEntry.warehouses[0].replenishment.minimumInventoryQuantity!=0){
                  articleRepart[storeEntry.id] = storeEntry.warehouses[0].replenishment.minimumInventoryQuantity;
                }
                
            }

            const articleBucket = store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]?.[referenceCol.reference_y2];
            if (!articleBucket?.[entry.barcode]) {
                console.warn(`refreshStock: barcode inconnu localement: ${entry.barcode}`);
                continue;
            }
            // console.log(articleRepart);
            
            store.commit('updateArticleRepartition', {
                marque: referenceCol.code_marque,
                theme: referenceCol.code_theme,
                reference: referenceCol.reference_y2,
                barcode: entry.barcode,
                repart: articleRepart,
            });
        }
    }
  watch(
    () => [store.state.etablissement, store.state.date],
    (newValues, oldValues) => {
        // Vérifier que les tableaux existent
        if (!newValues || !oldValues) return;
        
        const [newEtablissement, newDate] = newValues || [];
        const [oldEtablissement, oldDate] = oldValues || [];
        
        if (newEtablissement && newDate) {
          if(store.state.mode!='import'){
            refreshPrices(newEtablissement, newDate);
            // refreshPeriodePromo(newEtablissement, newDate)
            // refreshPeriodePromoUnit(newEtablissement,props.references[cab].type_promo)
            for(let cab in props.references){
              if(props.references[cab].type_promo!=''){
                console.log('props.references[cab].type_promo',props.references[cab].type_promo);
                
                refreshPeriodePromoUnit(newEtablissement,props.references[cab].type_promo)
                return 
              }else{
                periodProperties.value=''
              }
            }
            
          
          }
          
            // refreshPeriodePromo(newEtablissement)
        }
    },
    { immediate: true, deep: true }
  )
  let periodProperties=ref(null)
  async function refreshPeriodePromoUnit(etablissement,type_promo){
    console.log(etablissement,type_promo);
    periodProperties.value=''
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement?etablissement:'WEDI'}/price-list-periods/v1/${type_promo}`, //
      headers: { 
        'Authorization': `Bearer ${store.state.user.token_y2}`, 
        'Content-Type': 'application/json'
      }
    };
    axios.request(config)
    .then((response) => {
      if(response.data.id){
        periodProperties.value=`Uniquement ces couleurs sont en ${response.data.description} du ${response.data.dateRange.startDate.split('T')[0]} au ${response.data.dateRange.endDate.split('T')[0]}`
        return
      }
    })
    .catch((error) => {
    })
  }
  async function refreshPeriodePromo(etablissement,date){
    let referenceCol= props.references[Object.keys(props.references)[0]]
    for (let bar in  store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]){
      if(store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][bar].type_promo
          &&store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][bar].type_promo!=''
        ){
        let config = {
          method: 'get',
          maxBodyLength: Infinity,
          url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement?etablissement:'WEDI'}/price-list-periods/v1/${store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2][bar].type_promo}`, //
          headers: { 
            'Authorization': `Bearer ${store.state.user.token_y2}`, 
            'Content-Type': 'application/json'
          }
        };
        axios.request(config)
        .then((response) => {
          if(response.data.id){
            periodProperties.value=`Uniquement ces couleurs sont en ${response.data.description} du ${response.data.dateRange.startDate.split('T')[0]} au ${response.data.dateRange.endDate.split('T')[0]}`
            return
          }
          
        })
        .catch((error) => {
        })
      }
      
    }
    periodProperties.value=null
  }
  let skill=ref(0)
  let waiting=ref(false)
  const CONCURRENCY = 20;
    async function refreshPrices(etablissement, date) {
        let referenceCol = props.references[Object.keys(props.references)[0]]
        skill.value=0
        waiting.value=true
        // showSnackbar(`Mise à jour des prix et stock en cours !`, 'danger')
        const subTypeMapLocal = {
            // promo: [...subTypeMap.value.promo],
            // collec: [...subTypeMap.value.collec],
            // couleur: [...subTypeMap.value.couleur],
            // taille: [...subTypeMap.value.taille],
            promo: [],
            collec: [],
            couleur: [],
            taille: [],
        };

        // On aplatit toutes les références à traiter pour pouvoir les paralléliser proprement
        const allRefs = [];
        // for (const marque in store.state.articles) {
            // for (const theme in store.state.articles[marque]) {
                // for (const ref in store.state.articles[marque][theme]) {
        allRefs.push(store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]);
                // }
            // }
        // }

        await runWithConcurrency(allRefs, CONCURRENCY, async (reference) => {
            try {
                await refreshPrice(reference, etablissement, date, subTypeMapLocal);
            } catch (error) {
                console.error('Erreur refreshPrice', error);
            }
            try {
                await refreshStock(reference);
            } catch (error) {
                console.error('Erreur refreshStock', error);
            }
            // await refreshPeriodePromo(reference, etablissement)
        });

        // Un seul commit à la fin plutôt qu'à chaque article
        store.commit('setSubTypeMap', subTypeMapLocal);
        // store.state.progressDialog = false
        waiting.value=false
        // showSnackbar(`Mise à jour des prix et stock réussie !`, 'success')
    }

    /**
     * Exécute `worker` sur chaque élément de `items`, avec au plus `limit`
     * exécutions simultanées. Évite à la fois le "tout séquentiel" (lent)
     * et le "tout en parallèle" (peut saturer l'API).
     */
    async function runWithConcurrency(items, limit, worker) {
        const queue = [...items];
        const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
            while (queue.length) {
                // skill.value=Math.round(100*((totalCodeArticles.value-queue.length)/totalCodeArticles.value))
                const item = queue.shift();
                await worker(item);
            }
        });
        await Promise.all(runners);
    }

    function getBarCodes(reference) {
        return Object.values(reference)
            .map((entry) => `&barcodes=${encodeURIComponent(entry.codebarre)}`)
            .join('');
    }

    async function refreshPrice(reference, etablissement, date, subTypeMapLocal) {
        const referenceCol = reference[Object.keys(reference)[0]];
        periodProperties.value=''
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement}/selling-prices/v1?taxExcluded=false&date=${date}${getBarCodes(reference)}`,
            headers: {
                Authorization: `Bearer ${store.state.user.token_y2}`,
                'Content-Type': 'application/json',
            },
        };
        // console.log('config.url:',config.url);
        
        let response;
        try {
            response = await axios.request(config);
        } catch (error) {
            console.error(`refreshPrice: échec de la requête pour ${referenceCol?.reference_y2}`, error);
            return;
        }

        for (const priceInfo of response.data.prices ?? []) {
            const articleBucket = store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]?.[referenceCol.reference_y2];
            const article = articleBucket?.[priceInfo.barcode];

            if (!article) {
                console.warn(`refreshPrice: barcode inconnu localement: ${priceInfo.barcode}`);
                continue;
            }

            const isOnPromo = priceInfo.unitPrice.base !== priceInfo.unitPrice.current;

            const patch = {
                marque: referenceCol.code_marque,
                theme: referenceCol.code_theme,
                reference: referenceCol.reference_y2,
                barcode: priceInfo.barcode,
                vte_euro: priceInfo.unitPrice.base.toFixed(2),
                prix_promo: isOnPromo ? priceInfo.unitPrice.current.toFixed(2) : 0,
                type_promo: isOnPromo ? priceInfo.periodId : '',
            };

            // Mutation Vuex plutôt que modification directe du state
            store.commit('updateArticlePrice', patch);

            if (patch.type_promo && !subTypeMapLocal.promo.includes(patch.type_promo)) {
                subTypeMapLocal.promo.push(patch.type_promo);
            }
            if (article.collection && !subTypeMapLocal.collec.includes(article.collection)) {
                subTypeMapLocal.collec.push(article.collection);
            }
            if (article.code_couleur && !subTypeMapLocal.couleur.includes(article.code_couleur)) {
                subTypeMapLocal.couleur.push(article.code_couleur);
            }
            if (article.taille && !subTypeMapLocal.taille.includes(article.taille)) {
                subTypeMapLocal.taille.push(article.taille);
            }
        }
    }

    async function refreshStock(reference) {
        const referenceCol = reference[Object.keys(reference)[0]];

        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: `/cegid-api/Y2/98661025_001_PROD/api/available-quantities/v1?${getBarCodes(reference).substring(1)}`,
            headers: {
                Authorization: `Bearer ${store.state.user.token_y2}`,
                'Content-Type': 'application/json',
            },
        };

        let response;
        try {
            response = await axios.request(config);
        } catch (error) {
            console.error(`refreshStock: échec de la requête pour ${referenceCol?.reference_y2}`, error);
            return;
        }

        for (const barCode in response.data) {
            const entry = response.data[barCode];
            const articleStock = {};

            for (const storeEntry of entry.stores ?? []) {
                articleStock[storeEntry.id] = storeEntry.physicalQty;
            }

            const articleBucket = store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]?.[referenceCol.reference_y2];
            if (!articleBucket?.[entry.barcode]) {
                console.warn(`refreshStock: barcode inconnu localement: ${entry.barcode}`);
                continue;
            }

            store.commit('updateArticleStock', {
                marque: referenceCol.code_marque,
                theme: referenceCol.code_theme,
                reference: referenceCol.reference_y2,
                barcode: entry.barcode,
                stock: articleStock,
            });
        }
    }
    async function getComposition(){
    // isChanged.value=true
    // console.log(isChanged.value);
    
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `/cegid-api/Y2/98661025_001_PROD/api/products-statistics/v1/1/values`, //
      headers: { 
        'Authorization': `Bearer ${store.state.token}`, 
        'Content-Type': 'application/json'
      }
    };
    axios.request(config)
    .then((response) => {
      store.commit('updateComposition',
        response.data.values.map(el=>el=`${el.id} - ${el.description}`)
      )
      console.log(store.state.composition);
      
    })
    .catch((error) => {
    })
  }




  onMounted(() => {

    isChanged.value={
        promo:false,
        repart:false,
        fiche:false,
        dimensions:false
      }
      getRepartition()
      // getComposition()
      // if(store.state.mode!='import'){
      //   refreshPrices(store.state.itemsEtablissemnt.etabDEPO.etabliss.includes(store.state.etablissement)?'WEDI':store.state.etablissement,store.state.date)

      // }
      console.log(props.references);
      
      for(let cab in props.references){
        if(props.references[cab]&&props.references[cab].type_promo!=''){
          console.log('props.references[cab].type_promo',props.references[cab].type_promo);
          
          refreshPeriodePromoUnit(store.state.itemsEtablissemnt.etabDEPO.etabliss.includes(store.state.etablissement)?'WEDI':store.state.etablissement,props.references[cab].type_promo)
          return 
        }else{
          periodProperties.value=''
        }
      }
  })
    
  onUpdated(() => {
    isChanged.value.promo?isChanged.value.promo=false:''
    // for(let cab in props.references){
    //   if(props.references[cab].type_promo!=''){
    //     console.log('props.references[cab].type_promo',props.references[cab].type_promo);
        
    //     refreshPeriodePromoUnit(store.state.etablissement,props.references[cab].type_promo)
    //     return 
    //   }
      
    // }
    
    
  })



  
  </script>
  <style>
td{

    text-align: center;
    font-size: 10px;
  }
th{

    text-align: center;
    font-size: 10px;
    background-color: antiquewhite;

  }
  tbody{
    font-size: 10px;
    border-collapse: separate; 
  border-spacing: 5em;
  }
  
  .codebarre{  
    border-top:0.01rem solid;
    border-color:lightgrey ;

  }
  .filiale {
    color:blue;
    cursor: pointer;
  }
  .filiale:hover{
    background-color: lightgrey
  }
  .iconplus{
    cursor: pointer;
  }
  .iconplus:hover{
    background-color: antiquewhite;
  }
  .iconrefresh{
    cursor: pointer;
  }
  .iconrefresh:hover{
    background-color: rgb(164, 223, 228);
  }
  .tableArticle{
    
    border: 0.1em  solid;
    border-color:lightgrey ;
    /* margin-left: 10px; */
  }

  </style>