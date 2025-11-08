<template>
    <!-- <div class="container"> -->
        <!-- <span>Point de vente</span> -->
        <form action="" @submit.prevent="getArticles()">
            <v-sheet style="margin-top: 2em;margin-left:2em" width="200">
                <v-form  @submit.prevent>
                    <v-combobox 
                    label="Point de vente"
                    :items="itemsEtabs"
                    v-model="checkedEtab"
                    variant="outlined"
                ></v-combobox>
                <barcodeScanner></barcodeScanner>
                <h6>{{ scanBarCode }}</h6>
                <v-text-field
                    clearable
                    v-model="article"
                    label="Article"
                    variant="outlined"
                ></v-text-field>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="marques"
                    :items="itemsmarques"
                    v-model="checkedmarques"
                    variant="outlined"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Thèmes"
                    :items="itemsThemes"
                    v-model="checkedThemes"
                    variant="outlined"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Rayons"
                    :items="itemsRayons"
                    v-model="checkedRayons"
                    variant="outlined"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Familles"
                    :items="itemsFamilles"
                    v-model="checkedFamilles"
                    variant="outlined"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="SousFamilles"
                    :items="itemsSousFamilles"
                    v-model="checkedSousFamilles"
                    variant="outlined"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Collections"
                    :items="itemsCollections"
                    v-model="checkedCollections"
                    variant="outlined"
                ></v-combobox>
                <v-checkbox label="Stock?" v-model="enStock"></v-checkbox>
                <v-checkbox label="monStock?" v-model="monStock"></v-checkbox>
                <v-btn class="mt-2"  @click="getArticles()" block type="submit">Submit</v-btn>
                <v-overlay v-model="store.state.waiting"></v-overlay>
                </v-form>
            </v-sheet>
        </form>

</template>
<script setup>
    import { onMounted,computed,ref, watch } from 'vue';
    import axios from 'axios'
    import store from './store'
    import barcodeScanner from './barcodeScanner.vue';
    import router from './router'

    let checkedmarques=ref()
    let enStock=ref(true)
    let monStock=ref(false)
    let checkedThemes=ref()
    let checkedRayons=ref()
    let checkedFamilles=ref()
    let checkedSousFamilles=ref()
    let itemsSousFamilles=ref(store.state.sousFamilles)
    let itemsRayons=ref(store.state.rayons)
    let itemsFamilles=ref(store.state.familles)
    let itemsCollections=ref(['E23','E24','E25','H23','H24','H25','R23','R24','R25'])
    let checkedCollections=ref()
    let itemsmarques=ref( store.state.marques)
    const itemsEtabs = ref(['DK03','MN01','EN11','FT04','LI02','RO06','AR09','CO18','HB21','BR08','NP10','GE22','OO10','CA24','VX05','PR25','LO07','DEPO','DWEB'])
    let checkedEtab=ref('DEPO')
    let itemsThemes=ref([])
    const article=ref('')

    watch(checkedmarques,()=>{
    console.log('checkedmarqueschange');

        itemsThemes=store.state.themes.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[1].trim())).map(x=>x.split('|')[0].trim())
        itemsRayons=store.state.rayons.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim()))
        itemsFamilles=store.state.familles.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim()))
        itemsSousFamilles=store.state.sousFamilles.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim()))
        
    })
    watch(checkedRayons,()=>{
        itemsFamilles=store.state.familles.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim())).filter(el=>checkedRayons.value.map(x=>x.split('|')[1].trim()).find(m=>m==el.split('|')[1].trim()))
        itemsSousFamilles=store.state.sousFamilles.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim())).filter(el=>checkedRayons.value.map(x=>x.split('|')[1].trim()).find(m=>m==el.split('|')[1].trim()))
        
    })
    watch(checkedFamilles,()=>{
        itemsSousFamilles=store.state.sousFamilles.filter(el=>checkedmarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim())).filter(el=>checkedRayons.value.map(x=>x.split('|')[1].trim()).find(m=>m==el.split('|')[1].trim())).filter(el=>checkedFamilles.value.map(x=>x.split('|')[2].trim()).find(m=>m==el.split('|')[2].trim()))

    })

    let scanBarCode=computed(()=>{
        console.log('recherche', store.state.scanBarCode);
        
        return store.state.scanBarCode
    })
    
    async function getArticles(){   
        router.replace({ path: '/edisac' })
        store.commit('updateWaiting')
        store.commit('updateComponent',router.currentRoute.value.name)
        let chStock=enStock.value?(article.value?'':''):''
        let chMonStock=monStock.value?(article.value?``:''):''
        let chmarques=article.value?'':''
        let chThemes=''
        let chRayons=''
        let chFamilles=''
        let chSoufamilles=''
        let chCollections=''
        if (checkedmarques.value) {
            for (let i=0;i<checkedmarques.value.length;i++) {
                chmarques=chmarques+','+checkedmarques.value[i].split('-')[0].trim()
            }
        }
        if(checkedThemes.value){
            for (let i=0;i<checkedThemes.value.length;i++) {
                chThemes=chThemes+','+checkedThemes.value[i].split('-')[0].trim()
            }
        }
        if(checkedCollections.value){
            for (let i=0;i<checkedCollections.value.length;i++) {
                chCollections=chCollections+','+checkedCollections.value[i].split('-')[0].trim()
            }
        }
        if(checkedRayons.value){
            for (let i=0;i<checkedRayons.value.length;i++) {
                chRayons=chRayons+','+checkedRayons.value[i].split('|')[1].trim()
            }
        }
        if(checkedFamilles.value){
            for (let i=0;i<checkedFamilles.value.length;i++) {
                chFamilles=chFamilles+','+checkedFamilles.value[i].split('|')[2].trim()
            }
        }
        if(checkedSousFamilles.value){
            for (let i=0;i<checkedSousFamilles.value.length;i++) {
                chSoufamilles=chSoufamilles+','+checkedSousFamilles.value[i].split('|')[3].trim()
            }
        }
        // let url=    `http://vps-7154040e.vps.ovh.net:8282/apimyedisac/articlesdeep`+`?${article.value?'reference='+article.value:''}`+`${chmarques.replace('marques=,','marques=').trim()}`+`${chThemes.replace('themes=,','themes=').trim()}`+`${chRayons.replace('rayons=,','rayons=').trim()}`+`${chFamilles.replace('familles=,','familles=').trim()}`+`${chSoufamilles.replace('sousfamilles=,','sousfamilles=').trim()}`+`${chCollections.replace('collections=,','collections=').trim()}`+`${chStock.replace('stock=,','stock=').trim()}` +`${chMonStock.replace('monStock=,','monStock=').trim()}`
        let url=    `http://vps-7154040e.vps.ovh.net:8282/apimyedisac/articlesdeep`
        // console.log(url);
        let params={
            reference:article.value,
            marques:chmarques,
            themes:chThemes,
            rayons:chRayons,
            familles:chFamilles,
            sousfamilles:chSoufamilles,
            collections:chCollections,
            stock:chStock,
            monStock:chMonStock
        }
        let config = {
        method : 'get',
        url : url,
        params : params
        };
        return   axios.request(config)
        .then((response) => {
            console.log(response.data);
            
            store.commit('addArticles',response.data.articles) 
            store.commit('updateComponent',router.currentRoute.value.name)
            store.commit('updateWaiting')      
        })
        .catch((error) => {
        console.log(error);
        });
        
    }
    // const getData=()=>{
        itemsmarques=computed(()=>{
            return store.state.marques
        })
        itemsThemes=computed(()=>{
            return store.state.themes
        })
        itemsRayons=computed(()=>{
            return store.state.rayons
        })
        itemsFamilles=computed(()=>{
            return store.state.familles
        })
        itemsSousFamilles=computed(()=>{
            return store.state.sousFamilles
        })
        // }
    
    onMounted(() => {

        // getData()
        // getRecherche()
        // getClassification()
    })

</script>
<style>

</style>