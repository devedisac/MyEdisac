<template>
    <td  width="100">

            <span >{{ props.article.CODE_COULEUR }}/{{ props.article.COULEUR }}</span><br><span>{{props.article.EAN13_Y2&&!cab?props.article.EAN13_Y2:props.article.CODEBARRE}}</span>

    </td>
    <td>{{ props.article.TAILLE }}</td>
    <td>€<input type="text" :value="props.article.VTE_EURO" size="1" @change.prevent="updatePrix($event.target.value)"/></td>
    <td class="promo">{{ remise }}</td>
    <td class="promo" >
    <select class="promo" @change="addTypePromo($event.target.value)" width="100%">
        <option  v-for="key in typesPromo">{{key}}</option>
    </select>
    </td>
    <td class="promo"><input type="text" :disabled="props.article.TYPE_PROMO==''?true:false" :value="props.article.PRIX_PROMO?Number(props.article.PRIX_PROMO).toFixed(1):''" size="2" @change="addPromo($event.target.value)"/></td>
    <td>
    <select name="collections" id="collectionss" @change="updateCol($event.target.value)"  >
        <option >{{props.article.COLLECTION}}</option>
        <option  v-for="key in collections.filter(el=>el!=props.article.COLLECTION)" :value="key">{{key}}</option>
    </select>
    </td>
    <td  class="filiale"  v-for="el in etabDEPO.etabliss " :key="el" > {{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</td>
    <td class="filiale"><span>{{ sumStock(etabEdiFrNord.etabliss)+sumStock(etabEdiPDC.etabliss)!=0&&!repart?sumStock(etabEdiFrNord.etabliss)+sumStock(etabEdiPDC.etabliss):'' }}</span></td>
    <td class="etabclass" :style="[filiale(props.article.REPART[el],props.article.STOCK[el],props.article.STOCK['DEPO'])?etabclass2:'' ]"  v-if="col.edisacFranceCol" v-for="el in etabEdiFrNord.etabliss " :key="el"> 
        <span v-if="!repart">{{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="props.article.REPART[el]&&props.article.REPART[el]!=0?props.article.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
        
    </td>
    <td class="etabclass"  v-if="col.edisacFranceCol"   v-for="el in etabEdiPDC.etabliss " :key="el">
        <span v-if="!repart">{{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="props.article.REPART[el]&&props.article.REPART[el]!=0?props.article.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>

    <td class="filiale"><span>{{ sumStock(etabEdiBE.etabliss)!=0&&!repart?sumStock(etabEdiBE.etabliss):'' }}</span></td>

    <td  class="etabclass" v-if="col.edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss " :key="el">
        <span v-if="!repart">{{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="props.article.REPART[el]&&props.article.REPART[el]!=0?props.article.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td class="filiale"><span>{{ sumStock(etabLc.etabliss)!=0&&!repart?sumStock(etabLc.etabliss):'' }}</span></td>
    <td class="etabclass" v-if="col.etabLcCol"  v-for="el in etabLc.etabliss " :key="el" > 
        <span v-if="!repart">{{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="props.article.REPART[el]&&props.article.REPART[el]!=0?props.article.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td class="filiale"><span>{{ sumStock(etabEtrier.etabliss)!=0&&!repart?sumStock(etabEtrier.etabliss):'' }}</span></td>
    <td class="etabclass"  v-if="col.etabEtrierCol"  v-for="el in etabEtrier.etabliss " :key="el" >
        <span v-if="!repart">{{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="props.article.REPART[el]&&props.article.REPART[el]!=0?props.article.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    <td class="filiale"><span>{{ sumStock(etabReflex.etabliss)!=0&&!repart?sumStock(etabReflex.etabliss):'' }}</span></td>
    <td class="etabclass"  v-if="col.etabReflexCol"  v-for="el in etabReflex.etabliss " :key="el" > 
        <span v-if="!repart">{{ props.article.STOCK[el]?props.article.STOCK[el]:'' }}</span>
        <span v-else><input type="text" :value="props.article.REPART[el]&&props.article.REPART[el]!=0?props.article.REPART[el]:''" size="1" @change.prevent="updateRepart(el,$event.target.value)"/></span>
    </td>
    
</template>

<script setup>
    import { ref, watch, computed, reactive} from 'vue'
    import store from './store'
    const props= defineProps({
        article :    Object,
        col     :    Object,
        cab     :   Boolean,
        repart  :   Boolean
    })
    let isHovering =ref(false)
    let remise=ref(props.article.TYPE_PROMO&&props.article.VTE_EURO!=0?`${100*(1-(props.article.PRIX_PROMO/props.article.VTE_EURO)).toFixed(1)}%`:'')
    const etabDEPO=ref({'filliale':'DEPOT', 'etabliss':['DEPO','DWEB']})
    const etabAD=ref({'filliale':'AD', 'etabliss':['DEFEC','DEPAD','LITIG','NEGO','PHOTO','RECEP','TRANS']})
    const etabReflex=ref({'filliale':'Reflex', 'etabliss':['WEDI','WEBE','WENL','WETR','WOOM','WCAM','WAMZ']})
    const etabEtrier= ref({'filliale':'Etrier', 'etabliss':['CA24','VX05','PR25']})
    const etabEdiBE=ref({'filliale':'Edisac Belgique', 'etabliss':['BR08','NP10','GE22','OO10']})
    const etabEdiFrNord=ref({'filliale':'Edisac Nord', 'etabliss':['DK03','MN01','EN11','FT04','LI02','RO06']})
    const etabEdiPDC=ref({'filliale':'Edisac PDC', 'etabliss':['AR09','CO18','HB21']})
    const etabLc=ref({'filliale':'Lonchamp', 'etabliss':['LO07']})
    let collectionColor=ref(props.article.COLLECTION)
    let typesPromo=ref([`${props.article.TYPE_PROMO!=''?props.article.TYPE_PROMO:' '}`,'PBG','OUTLET','BF','D1','D2','D3'])
    let collections=ref(['E23','E24','E25','H23','H24','H25','R23','R24','R25'])
    watch(collectionColor,(newcol,oldcol)=>{
        if(oldcol){
            let referenceCol=props.article
            let articlesTab=store.state.articles[props.article.CODE_MARQUE][props.article.CODE_THEME][props.article.REFERENCE_Y2]
            for(let key in articlesTab){
                if(store.state.articles[props.article.CODE_MARQUE][props.article.CODE_THEME][props.article.REFERENCE_Y2][key].CODE_COULEUR==props.article.CODE_COULEUR){
                    store.commit('updateCollectionColor',{'referenceCol':referenceCol,'key':key,'collection':{newcol,oldcol}})
                    console.log(store.state.articles[props.article.CODE_MARQUE][props.article.CODE_THEME][props.article.REFERENCE_Y2][key].COLLECTION);
                    
                }
            }  

        }
    })
    watch(collectionColor,(newcol,oldcol)=>{
        
    })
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
    const backGroundColor=ref('')
    const sumStock = (obj) => {
        let sum=0
        for(let keys=0;keys<obj.length;keys++){
           
            sum=sum+(props.article.STOCK[obj[keys]]?props.article.STOCK[obj[keys]]:0)
        }
        return sum
    }
    const updateCol=(value)=>{
        collectionColor.value=value
    }
    const updatePrix=(value)=>{
        let referenceCol=props.article
        let oldPrix=value
        let newPrix=value
        let newRemise=remise.value
        store.commit('updatePrix',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'prix':{oldPrix,newPrix,newRemise}})
        remise.value=props.article.TYPE_PROMO&&props.article.VTE_EURO!=0?`${100*(1-(props.article.PRIX_PROMO/props.article.VTE_EURO)).toFixed(1)}%`:''
    }
    const addPromo=(value)=>{
        let referenceCol=props.article
        let oldPrix=value
        let newPrix=value
        store.commit('updatePromo',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'prix':{oldPrix,newPrix}})
        // console.log(props.article.PRIX_PROMO);
        // console.log(store.state.articles[props.article.CODE_MARQUE][props.article.CODE_THEME][props.article.REFERENCE_Y2][props.article.CODEBARRE].PRIX_PROMO);
        remise.value=props.article.TYPE_PROMO&&props.article.VTE_EURO!=0?`${100*(1-(props.article.PRIX_PROMO/props.article.VTE_EURO)).toFixed(1)}%`:''
        
    }
    const addTypePromo=(value)=>{
        let referenceCol=props.article
        let oldType=value
        let newType=value
        store.commit('addTypePromo',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'prix':{oldType,newType}})
        remise.value=value==''?'':remise.value
        
    }
    const updateRepart=(mag,newRepart)=>{
        let referenceCol=props.article
        store.commit('updateRepart',{'referenceCol':referenceCol,'key':referenceCol.CODEBARRE,'repart':{mag,newRepart}})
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
    color: blue;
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