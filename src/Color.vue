<template>
    <td  width="100">
        <span >{{ codebarre.CODE_COULEUR }}/{{ codebarre.COULEUR }}</span><br><span>{{codebarre.EAN13_Y2&&!cab?codebarre.EAN13_Y2:codebarre.CODEBARRE}}</span>
    </td>
    <td>{{ codebarre.TAILLE }}</td>
    <td>€<input type="text" :value="codebarre.VTE_EURO" size="1" @change.prevent="updatePrix($event.target.value)"/></td>
    <td class="iconplus" width="50" v-if="!visible&&!visiblefunction" @click="visible=true"><v-icon class="iconplus" icon="mdi-plus" ></v-icon></td>
    <td class="iconplus" width="50" v-if="(visible||visiblefunction)&&remise==0" @click="visible=false"><v-icon class="iconplus" icon="mdi-cancel" ></v-icon></td>
    <td class="promo" :style="[codebarre.TYPE_PROMO=='PBG'?typePromoPBG:typePromo]" v-if="(visible||visiblefunction)&&remise!=0">{{ remise }}</td>
    <td class="promo" v-if="visible||visiblefunction" >
    <select class="promo" :style="[codebarre.TYPE_PROMO=='PBG'?typePromoPBG:typePromo]" @change="addTypePromo($event.target.value)" width="100%">
        <option >{{codebarre.TYPE_PROMO}}</option>
        <option v-if="typesPromo.length>1" v-for="key in typesPromo">{{key}}</option>
    </select>
    </td >
    <td v-if="visible||visiblefunction" class="promo" :style="[codebarre.TYPE_PROMO=='PBG'?typePromoPBG:typePromo]"><span v-if="codebarre.PRIX_PROMO">€</span><input class="promo"  :style="[codebarre.TYPE_PROMO=='PBG'?typePromoPBG:typePromo]" type="text" :disabled="codebarre.TYPE_PROMO==''?true:false" :value="codebarre.PRIX_PROMO?Number(codebarre.PRIX_PROMO).toFixed(1):''" size="2" @change="addPromo($event.target.value)"/></td>
    <td>
    <select name="collections" id="collections" @change="updateCollection($event.target.value)"  >
        <option >{{codebarre.COLLECTION}}</option>
        <option  v-for="key in collections">{{key}}</option>
    </select>
    </td>
    <td  class="filiale"  v-for="el in etabDEPO.etabliss " :key="el" > {{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</td>
    <td class="filiale"><span>{{ sumStock(etabEdiFrNord.etabliss)+sumStock(etabEdiPDC.etabliss)!=0&&!repart?sumStock(etabEdiFrNord.etabliss)+sumStock(etabEdiPDC.etabliss):'' }}</span></td>
    <td class="etabclass" :style="[filiale(codebarre.REPART[el],codebarre.STOCK[el],codebarre.STOCK['DEPO'])?etabclass2:'' ]"  v-if="col.edisacFranceCol" v-for="el in etabEdiFrNord.etabliss " :key="el"> 
        <span v-if="!repart">{{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="codebarre.REPART[el]&&codebarre.REPART[el]!=0?codebarre.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>        
    </td>
    <td class="etabclass"  v-if="col.edisacFranceCol"   v-for="el in etabEdiPDC.etabliss " :key="el">
        <span v-if="!repart">{{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="codebarre.REPART[el]&&codebarre.REPART[el]!=0?codebarre.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>

    <td class="filiale"><span>{{ sumStock(etabEdiBE.etabliss)!=0&&!repart?sumStock(etabEdiBE.etabliss):'' }}</span></td>

    <td  class="etabclass" v-if="col.edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss " :key="el">
        <span v-if="!repart">{{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="codebarre.REPART[el]&&codebarre.REPART[el]!=0?codebarre.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td class="filiale"><span>{{ sumStock(etabLc.etabliss)!=0&&!repart?sumStock(etabLc.etabliss):'' }}</span></td>
    <td class="etabclass" v-if="col.etabLcCol"  v-for="el in etabLc.etabliss " :key="el" > 
        <span v-if="!repart">{{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="codebarre.REPART[el]&&codebarre.REPART[el]!=0?codebarre.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td class="filiale"><span>{{ sumStock(etabEtrier.etabliss)!=0&&!repart?sumStock(etabEtrier.etabliss):'' }}</span></td>
    <td class="etabclass"  v-if="col.etabEtrierCol"  v-for="el in etabEtrier.etabliss " :key="el" >
        <span v-if="!repart">{{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="codebarre.REPART[el]&&codebarre.REPART[el]!=0?codebarre.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td class="filiale"><span>{{ sumStock(etabReflex.etabliss)!=0&&!repart?sumStock(etabReflex.etabliss):'' }}</span></td>
    <td class="etabclass"  v-if="col.etabReflexCol"  v-for="el in etabReflex.etabliss " :key="el" > 
        <span v-if="!repart">{{ codebarre.STOCK[el]?codebarre.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="codebarre.REPART[el]&&codebarre.REPART[el]!=0?codebarre.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td v-if="isChanged">
        <v-icon color="success" @click="validerArticles()" title="exporter les changements" icon="mdi-check-circle" class="exporter"></v-icon>
    </td>
    
</template>
<script setup>
    import { ref, watch, computed} from 'vue'
    import store from './store'
    import axios from 'axios'
    const props= defineProps({
        article :   Object,
        col     :   Object,
        cab     :   Boolean,
        repart  :   Boolean,
        visiblefunction: Boolean
    })
    let isChanged=ref(false)
    let visible= defineModel()
    const emit = defineEmits(['isChangedCol'])
    let codebarre=computed(()=>{
        return props.article
    })
    let remise=computed(()=>{
        return codebarre.value.TYPE_PROMO&&codebarre.value.VTE_EURO!=0?`${100*(1-(codebarre.value.PRIX_PROMO/codebarre.value.VTE_EURO)).toFixed(1)}%`:''})
    const etabDEPO=ref({'filliale':'DEPOT', 'etabliss':['DEPO','DWEB']})
    const etabAD=ref({'filliale':'AD', 'etabliss':['DEFEC','DEPAD','LITIG','NEGO','PHOTO','RECEP','TRANS']})
    const etabReflex=ref({'filliale':'Reflex', 'etabliss':['WEDI','WEBE','WENL','WETR','WOOM','WCAM','WAMZ']})
    const etabEtrier= ref({'filliale':'Etrier', 'etabliss':['CA24','VX05','PR25']})
    const etabEdiBE=ref({'filliale':'Edisac Belgique', 'etabliss':['BR08','NP10','GE22','OO10']})
    const etabEdiFrNord=ref({'filliale':'Edisac Nord', 'etabliss':['DK03','MN01','EN11','FT04','LI02','RO06']})
    const etabEdiPDC=ref({'filliale':'Edisac PDC', 'etabliss':['AR09','CO18','HB21']})
    const etabLc=ref({'filliale':'Lonchamp', 'etabliss':['LO07']})
    let collectionColor=computed(()=>{
        return codebarre.value.COLLECTION})
    let typesPromo=computed(()=>{
        return codebarre.value.TYPE_PROMO?[codebarre.value.TYPE_PROMO]:['PBG','OUTLET','BF','D1','D2','D3']})
    let collections=ref(['E23','E24','E25','H23','H24','H25','R23','R24','R25'])
    const updateCollection=(value)=>{
        isChanged.value=true
        let newcol=value
        let oldcol=value
        let referenceCol=codebarre.value
        let articlesTab=store.state.articles[codebarre.value.CODE_MARQUE][codebarre.value.CODE_THEME][codebarre.value.REFERENCE_Y2]
        for(let key in articlesTab){
            if(store.state.articles[codebarre.value.CODE_MARQUE][codebarre.value.CODE_THEME][codebarre.value.REFERENCE_Y2][key].CODE_COULEUR==codebarre.value.CODE_COULEUR){
                store.commit('updateCollectionColor',{'referenceCol':referenceCol,'key':key,'collection':{newcol,oldcol}})  
            }
        }  
    }
    const filiale=(repart,etab,depo)=>{ 
        repart=repart?repart:0
        etab=etab?etab:0
        depo=depo?depo:0
        return etab-repart<0&&etab-depo<0?true:false
    }
    const etabclass2 = ref({
        'background-color': 'pink',
        'cursor': 'pointer'
    })
    const typePromo = ref({
        'color': 'red',
        'cursor': 'pointer'
    })
    const typePromoPBG = ref({
        'color': 'blue',
        'cursor': 'pointer'
    })
    const sumStock = (obj) => {
        let sum=0
        for(let keys=0;keys<obj.length;keys++){
            sum=sum+(codebarre.value.STOCK[obj[keys]]?Number(codebarre.value.STOCK[obj[keys]]):0)
        }
        return sum
    }
    const updateCol=(value)=>{
        collectionColor.value=value
    }
    const updatePrix=(value)=>{
        isChanged.value=true
        let referenceCol=codebarre.value
        let oldPrix=value
        let newPrix=value
        let newRemise=remise.value
        store.commit('updatePrix',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'prix':{oldPrix,newPrix,newRemise}})
        remise=codebarre.value.TYPE_PROMO&&codebarre.value.VTE_EURO!=0?`${100*(1-(codebarre.value.PRIX_PROMO/codebarre.value.VTE_EURO)).toFixed(1)}%`:''
    }
    const addPromo=(value)=>{
        emit('isChangedCol',true)
        let referenceCol=codebarre.value
        let oldPrix=value
        let newPrix=value
        store.commit('updatePromo',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'prix':{oldPrix,newPrix}})
        remise=codebarre.value.TYPE_PROMO&&codebarre.value.VTE_EURO!=0?`${100*(1-(codebarre.value.PRIX_PROMO/codebarre.value.VTE_EURO)).toFixed(1)}%`:''
        
    }
    const addTypePromo=(value)=>{
        emit('isChangedCol',true)
        let referenceCol=codebarre.value
        let oldType=value
        let newType=value
        let articlesTab=store.state.articles[codebarre.value.CODE_MARQUE][codebarre.value.CODE_THEME][codebarre.value.REFERENCE_Y2]
        for(let key in articlesTab){
                store.commit('addTypePromo',{'referenceCol':referenceCol,'key':key,'prix':{oldType,newType}})
                // store.commit('updateCollectionColor',{'referenceCol':referenceCol,'key':key,'collection':{newcol,oldcol}})
        }  
         remise=value==''?'':remise.value  
    }
    const updateRepart=(mag,newRepart)=>{
        isChanged.value=true
        let referenceCol=codebarre.value
        store.commit('updateRepart',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'repart':{mag,newRepart}})
    }

    const validerArticles=()=>{
        isChanged.value=false
        let referenceCol=codebarre.value
        let data = {[referenceCol.CODEBARRE]:store.state.articles[referenceCol.CODE_MARQUE][referenceCol.CODE_THEME][referenceCol.REFERENCE_Y2][referenceCol.CODEBARRE]}
        let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'http://my.edisac.com:8282/apimyedisac/articles',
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
<style>
input {
    text-align: center;
}

.etabclass{
    width: 40px;
    text-align: center;
    border-color: lightgrey;
    
    /* border:0.01rem solid */
    }
.etabclass:hover{
    background-color: lightgrey
    }
.etabclass2{
    background-color: pink;
    text-align: center;
    cursor: pointer;
}
.promo{
    cursor: pointer;
    }

.promo:hover {
  background-color: lightgrey
}
.test{
    background-color:red
}
td{
    text-align: center;
}
.filiale{
    border-left: 0.1em  solid;
    border-color:lightgrey ;
}

</style>