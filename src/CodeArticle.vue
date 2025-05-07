<template>
  <div class="container">
    <div class="row">
      <div class="col-2">
        <v-switch :label="cab?'CAB':'EAN13'" v-model="cab" ></v-switch>
      </div>
      <div class="col-4">
        <v-switch :label="repart?'Répartition':'Stock'" v-model="repart" ></v-switch>
      </div>
    </div> 
  </div> 
  <table>
    <v-card>
      <tbody>
        <tr>
          <th width="100"  > Image</th>
          <th>Nom Appel</th>
          <th>Réf fourn</th>
          <th>Désignation</th>
          <th>Collection</th>
          <th>Dépot</th>
          <th>Mag</th>
          <th>Prix</th>
        </tr>
        <tr>
          <td  width="100" class="iconplus">
            <DialogFicheArticle :references></DialogFicheArticle>
          </td>
          <td>{{ props.references[Object.keys(props.references)[0]].REFERENCE_Y2 }}</td>
          <td><input type="text" style="text-align:center" :value="props.references[Object.keys(props.references)[0]].REF_FOURN" @change.prevent="updateReference('REF_FOURN',$event.target.value)"/></td>
          <td><input type="text" style="text-align:center" :value="props.references[Object.keys(props.references)[0]].DESIGNATION" @change.prevent="updateReference('DESIGNATION',$event.target.value)"/></td>
          <td> 
              <select name="collections" id="collections" v-model="collectionRef" >
                <option  v-for="key in collections">{{key}}</option>
              </select>
          </td>
          <td>{{ sumAD(etabDEPO.etabliss) }}</td>
          <td>{{ sumAD(etabEdiFrNord.etabliss)+sumAD(etabEdiPDC.etabliss)+sumAD(etabEdiBE.etabliss)+sumAD(etabLc.etabliss)+sumAD(etabEtrier.etabliss)   }}</td>
          <td>€<input type="text" id="name" name="name"  :value="props.references[Object.keys(props.references)[0]].VTE_EURO" @change.prevent="updatePrix($event.target.value)" size="2"  /></td>
        </tr>
        <tr>
          <td width="100" ></td>
          <td colspan="20" style="text-align:left">
            <input type="text"  :value="props.references[Object.keys(props.references)[0]].DIMENSION" @change.prevent="updateReference('DIMENSION',$event.target.value)"  size="6"/> //
            <input type="text"  :value="Number(props.references[Object.keys(props.references)[0]].POIDSNET).toFixed(3)" @change.prevent="updateReference('POIDSNET',$event.target.value)"  size="2"/>  Kg
          </td>
          <td colspan="20"></td>
        </tr>
        <tr>
        </tr>
        
        <tr >
          <td width="100" ><img src="http://intranet.edisac.com/images/nopic2.gif" alt="Italian Trulli" width="100%" height="100%"> </td>
          <td colspan="20">
            <table>
              <tbody class="tableArticle">
                <tr>
                  <th width="90"> Couleur</th>
                  <th width="40">Taille</th>
                  <th width="50">Prix</th>
                  <th width="50" v-if="!visiblefunction&&!visible">Promo</th>
                  <th width="40" v-if="visiblefunction||visible">Remise</th>
                  <th width="60" v-if="visiblefunction||visible">Type</th>
                  <th width="50" v-if="visiblefunction||visible">Promo</th>
                  <th width="50" >Collec.</th>
                  <th  class="etabclass"  v-for="el in etabDEPO.etabliss " :key="el"><span>{{ el }}</span></th>
                  <th width="50" class="filiale" @click="edisacFrance()"><span >France </span></th>
                  <th class="etabclass"  v-if="edisacFranceCol"   v-for="el in etabEdiFrNord.etabliss " :key="el"> {{ el }}</th>
                  <th class="etabclass"  v-if="edisacFranceCol"   v-for="el in etabEdiPDC.etabliss " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacBelgique()"><span >Belgique </span> </th>
                  <th class="etabclass"  v-if="edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacLongchamp()"><span >Longchamp </span> </th>
                  <th class="etabclass"  v-if="etabLcCol"   v-for="el in etabLc.etabliss " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacEtrier()"><span >Etrier </span> </th>
                  <th class="etabclass"  v-if="etabEtrierCol"   v-for="el in etabEtrier.etabliss " :key="el"> {{ el }}</th>
                  <th width="50" class="filiale" @click="edisacReflex()"><span >Reflex </span> </th>
                  <th class="etabclass"  v-if="etabReflexCol"   v-for="el in etabReflex.etabliss " :key="el"> {{ el }}</th>
                </tr>
                <tr  class="codebarre" v-for="article in ordered(references)" style="margin-right: 0.5em;">
                  <Color  
                    :article 
                    :col 
                    :cab 
                    :repart 
                    v-model="visible" 
                    :visiblefunction 
                    @isChangedCol="()=>{isChanged=true}">
                  </Color>
                </tr>
                <tr>
                  
                </tr>
              </tbody>
            </table> 
          </td>
        </tr>
      </tbody>
      <v-btn  block color="primary" v-if="isChanged"
          @click="validerArticles();loading=true">
          Valider
          <v-progress-linear indeterminate ></v-progress-linear>
      </v-btn>
      
    </v-card>
    <v-divider class="border-opacity-25"></v-divider>
    </table>
    
  
</template>
  <script setup>
  import {onMounted,computed, ref, watch, reactive} from 'vue'
  import Color from './Color.vue';
  import DialogFicheArticle from './DialogFicheArticle.vue';
  import store from './store'
  import axios from 'axios'
  let isChanged=ref(false)
  const cab=ref(false)
  const repart=ref(false)
  const props= defineProps({
    references:Object
  })
  const ordered=(referenced) =>{
    return Object.keys(referenced).sort().reduce(
        (obj, key) => { 

          obj[key] = referenced[key]; 
          return obj;
        }, 
        {}
      );
  }
  const sumAD=(depo)=>{
    let sum=0
    for(let dep in depo){
      for (let cab in props.references) {
          sum=sum+(props.references[cab].STOCK[depo[dep]]?Number(props.references[cab].STOCK[depo[dep]]):0)
      }
    }
    return sum
  }
  let visible=defineModel(false)

  let visiblefunction=computed(()=>{
      let cond=false
      for(let key in props.references)
      { if(props.references[key].TYPE_PROMO!=''){
        return cond=true
        }
      }
      
      return cond
  })
  const etabDEPO=ref({'filliale':'DEPOT', 'etabliss':['DEPO','DWEB']})
  const etabAD=ref({'filliale':'AD', 'etabliss':['DEFEC','DEPAD','LITIG','NEGO','PHOTO','RECEP','TRANS']})
  const etabReflex=ref({'filliale':'Reflex', 'etabliss':['WEDI','WEBE','WENL','WETR','WOOM','WCAM','WAMZ']})
  const etabEtrier= ref({'filliale':'Etrier', 'etabliss':['CA24','VX05','PR25']})
  const etabEdiBE=ref({'filliale':'Edisac Belgique', 'etabliss':['BR08','NP19','GE22','OO10']})
  const etabEdiFrNord=ref({'filliale':'Edisac Nord', 'etabliss':['DK03','MN01','EN11','FT04','LI02','RO06',]})
  const etabEdiPDC=ref({'filliale':'Edisac PDC', 'etabliss':['AR09','CO18','HB21']})
  const etabLc=ref({'filliale':'Lonchamp', 'etabliss':['LO07']})
  const edisacFranceCol=ref(false)
  const edisacBelgiqueCol=ref(false)
  const etabLcCol=ref(false)
  const etabReflexCol=ref(false)
  const etabEtrierCol=ref(false)
  let loading=ref(false)
  const collectionRef=ref(props.references[Object.keys(props.references)[0]].COLLECTION)
  let col=ref({
    'edisacFranceCol':edisacFranceCol,
    'edisacBelgiqueCol':edisacBelgiqueCol,
    'etabLcCol':etabLcCol,
    'etabReflexCol':etabReflexCol,
    'etabEtrierCol':etabEtrierCol
  }
      
      
    )
  let typesPromo=ref(['PBG','OUTLET','BF','D1','D2','D3'])
  const edisacBelgique=()=>{
    edisacBelgiqueCol.value=!edisacBelgiqueCol.value
    edisacFranceCol.value=false
    etabLcCol.value=false
    etabEtrierCol.value=false
    etabReflexCol.value=false
  }
  const edisacFrance=()=>{
    edisacFranceCol.value=!edisacFranceCol.value
    etabLcCol.value=false
    etabEtrierCol.value=false
    etabReflexCol.value=false
    edisacBelgiqueCol.value=false
  }
  const edisacLongchamp=()=>{
    etabLcCol.value=!etabLcCol.value
    etabEtrierCol.value=false
    etabReflexCol.value=false
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
  }
  const edisacEtrier=()=>{
    etabEtrierCol.value=!etabEtrierCol.value
    etabReflexCol.value=false
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
    etabLcCol.value=false
    
  }
  const edisacReflex=()=>{
    etabReflexCol.value=!etabReflexCol.value
    edisacBelgiqueCol.value=false
    edisacFranceCol.value=false 
    etabLcCol.value=false
    etabEtrierCol.value=false
    
  }


  let collections=ref([`${collectionRef}`,'E23','E24','E25','H23','H24','H25','R23','R24','R25'].filter(el=>el!=collectionRef))

  
  watch(collectionRef,(newcol,oldcol)=>{
      isChanged.value=true
      let referenceCol=props.references[Object.keys(props.references)[0]]
      let articlesTab=store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2]
      for(let key in articlesTab){
        if(store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2][key].COLLECTION==oldcol){
          store.commit('updateCollection',{'referenceCol':referenceCol,'key':key,'collection':{newcol,oldcol}})
        }
      } 
  })
  const validerArticles=()=>{
    isChanged.value=false
    let referenceCol=props.references[Object.keys(props.references)[0]]
    let data = store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2]
    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://my.edisac.com:8282/apimyedisac/articles',
    headers: { 
        'Content-Type': 'application/json'
    },
    data : data
    }
    loading.value=false
    return axios.request(config)
    .then((response) => { 
        console.log(response);
        
    })
    .catch((error) => {
    console.log(error);
    });



 }



  // const updatePrix=(value)=>{
  //   let referenceCol=props.references[Object.keys(props.references)[0]]
  //     // console.log(referenceCol);
      
  //     let articlesTab=store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2]
  //     for(let key in articlesTab){
  //       // console.log(key);
        
  //       if(store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2][key].COLLECTION==oldcol){
  //         store.commit('updateCollection',{'referenceCol':referenceCol,'key':key,'collection':{oldcol,newcol}})
  //       }
  //     } 
  // }
  const updatePrix=(value)=>{
    // console.log(value);
    isChanged.value=true
    let referenceCol=props.references[Object.keys(props.references)[0]]
    let oldPrix=value
    let newPrix=value
    let articlesTab=store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2]
    for(let key in articlesTab){
      store.commit('updatePrix',{'referenceCol':referenceCol,'key':key,'prix':{oldPrix,newPrix}})
    }  
  }
  const updateReference=(champs,value)=>{
    isChanged.value=true
    let referenceCol=props.references[Object.keys(props.references)[0]]
    let articlesTab=store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2]
    for(let key in articlesTab){
      store.commit('updateReference',{'referenceCol':referenceCol,'key':key,'data':{champs,value}})
    }  
  }

  onMounted(() => {
    // console.log(props.references[Object.keys(props.references)[0]].value);
    // visiblefunction()
    
    
  })



  
  </script>
  <style>
td{
    /* border-right: solid 1px;
    border-bottom: solid 1px; */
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
  .tableArticle{
    border: 0.1em  solid;
    border-color:lightgrey ;
  }

  </style>