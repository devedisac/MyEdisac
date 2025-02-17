<template>
    <div class="pa-4 text-center">
      <v-dialog
        v-model="dialog"
        max-width="600"
      >
      <!-- <Recherche></Recherche> -->
        <template v-slot:activator="{ props: activatorProps }">
          <v-btn
            class="text-none font-weight-regular"
            prepend-icon="mdi-account"
            text="Edit Profile"
            variant="tonal"
            v-bind="activatorProps"
          ></v-btn>
        </template>
  
        <v-card
          prepend-icon="mdi-account"
          title="User Profile"
        >
          <v-card-text>

            
                
                <hr>
                
                <hr>
                
                <hr>
                
                <hr>
                
                <hr>
                



            <v-row dense>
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
              ><v-combobox
                    clearable
                    chips
                    multiple
                    label="Marques"
                    :items="itemsMarques"
                    v-model="checkedMarques"
                    variant="outlined"
                ></v-combobox>
                
              </v-col><v-combobox
                    clearable
                    chips
                    multiple
                    label="Thèmes"
                    :items="itemsThemes"
                    v-model="checkedThemes"
                    variant="outlined"
                ></v-combobox>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              ><v-combobox
                    clearable
                    chips
                    multiple
                    label="Rayons"
                    :items="itemsRayons"
                    v-model="checkedRayons"
                    variant="outlined"
                ></v-combobox>
                
              </v-col>
  
              <v-col
                cols="12"
                md="4"
                sm="6"
              ><v-combobox
                    clearable
                    chips
                    multiple
                    label="Familles"
                    :items="itemsFamilles"
                    v-model="checkedFamilles"
                    variant="outlined"
                ></v-combobox>
                
              </v-col>
  
              <v-col
                cols="12"
                sm="6"
              ><v-combobox
                    clearable
                    chips
                    multiple
                    label="SousFamilles"
                    :items="itemsSousFamilles"
                    v-model="checkedSousFamilles"
                    variant="outlined"
                ></v-combobox>
                
              </v-col>
  
              <v-col
                cols="12"
                sm="6"
              ><v-combobox
                    clearable
                    chips
                    multiple
                    label="Collections"
                    :items="itemsCollections"
                    v-model="checkedCollections"
                    variant="outlined"
                ></v-combobox>
               
              </v-col>
            </v-row>
  
            <small class="text-caption text-medium-emphasis">*indicates required field</small>
          </v-card-text>
  
          <v-divider></v-divider>
  
          <v-card-actions>
            <v-spacer></v-spacer>
  
            <v-btn
              text="Close"
              variant="plain"
              @click="dialog = false"
            ></v-btn>
  
            <v-btn
              color="primary"
              text="Save"
              variant="tonal"
              @click="dialog = false"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </template>
  <script>


import { onMounted,provide,ref, watch } from 'vue';
    import axios from 'axios'
    import store from './store'

    let checkedMarques=ref()
    let checkedThemes=ref()
    let checkedRayons=ref()
    let checkedFamilles=ref()
    let checkedSousFamilles=ref()
    let itemsSousFamilles=ref([])
    let sousFamilles=ref([])
    let itemsRayons=ref([])
    let Rayons=ref([])
    let itemsFamilles=ref([])
    let Familles=ref([])
    let itemsCollections=ref(['E23','E24','E25','H23','H24','H25','R23','R24','R25'])
    let checkedCollections=ref()
    let   itemsMarques=ref( [
          'Patientez SVP'
        ])
        const itemsEtabs = ref(['DEPO','MN01'])
    const itemsThemes=ref([])
    const themes=ref([])

    const article=ref('') 


    const checkedM=()=>{
        checkedMarques.value?checkedMarques.value.map(x=>x.split('-')[0].trim()):{}
        return  checkedMarques.value
        
    }
    watch(checkedMarques,()=>{
        
        
        itemsThemes.value=themes.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[1].trim())).map(x=>x.split('|')[0].trim())
        
        itemsRayons.value=Rayons.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim()))
        itemsFamilles.value=Familles.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim()))
        itemsSousFamilles.value=sousFamilles.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim()))
        
    })
    watch(checkedRayons,()=>{
        itemsFamilles.value=Familles.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim())).filter(el=>checkedRayons.value.map(x=>x.split('|')[1].trim()).find(m=>m==el.split('|')[1].trim()))
        itemsSousFamilles.value=sousFamilles.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim())).filter(el=>checkedRayons.value.map(x=>x.split('|')[1].trim()).find(m=>m==el.split('|')[1].trim()))
        
    })
    watch(checkedFamilles,()=>{
        itemsSousFamilles.value=sousFamilles.value.filter(el=>checkedMarques.value.map(x=>x.split('-')[0].trim()).find(m=>m==el.split('|')[0].trim())).filter(el=>checkedRayons.value.map(x=>x.split('|')[1].trim()).find(m=>m==el.split('|')[1].trim())).filter(el=>checkedFamilles.value.map(x=>x.split('|')[2].trim()).find(m=>m==el.split('|')[2].trim()))

        
    })

    const rules =ref( [
        value => {
          if (value) return true

          return 'You must enter an article.'
        }
      ])
    const getRecherche=()=>{

        let config = {
        method: 'get',
        url: 'http://192.0.1.138:8090/api/recherche'
        };
        return   axios.request(config)
        .then((response) => {
            console.log( 'fetching recherche');    
        itemsMarques.value =Object.keys(response.data).map((x) => x +" - " +response.data[x][Object.keys(response.data[x])[0]].MARQUE);
        themes.value=[]
        for (const keys in response.data) {
            for (const key in response.data[keys]) {

            themes.value.push([key] +' - '+ response.data[keys][key].THEME +' | '+  keys)
            }
        }
        itemsThemes.value=themes.value  
        console.log( 'fetched');         
        })
        .catch((error) => {
        console.log(error);
        });
    }
    
    const getClassification=()=>{
        let config = {
        method: 'get',
        url: 'http://192.0.1.138:8090/api/classification'
        };
        return   axios.request(config)
        .then((response) => {
            console.log( 'fetching classes'); 
            for (const mar in response.data) {
                for (const ray in response.data[mar]) {
                Rayons.value.push([mar] +'|'+ [ray])
                    for (const fam in response.data[mar][ray]) {
                        Familles.value.push([mar] +'|'+ [ray]+'|'+[fam])
                        for (const sfam in response.data[mar][ray][fam]) {
                            sousFamilles.value.push([mar] +'|'+ [ray]+'|'+[fam]+'|'+[sfam])
                        }
                        
                    }

                }
            }
            
            itemsRayons.value=Rayons.value
            itemsFamilles.value=Familles.value
            itemsSousFamilles.value=sousFamilles.value
            console.log( 'fetched'); 
            // console.log(itemsFamilles.value);
            

        })
    }
    function getArticles(){   
        let chMarques=article.value?'&marques=':'marques='
        let chThemes='&themes='
        let chCollections='&collections='
        if (checkedMarques.value) {
            for (let i=0;i<checkedMarques.value.length;i++) {
                chMarques=chMarques+','+checkedMarques.value[i].split('-')[0].trim()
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
        let url=    `http://192.0.1.138:8090/api/articles`+`?${article.value?'reference='+article.value:''}`+`${chMarques.replace('marques=,','marques=').trim()}`+`${chThemes.replace('themes=,','themes=').trim()}`+`${chCollections.replace('collections=,','collections=').trim()}`
        console.log(url);
        
        let config = {
        method: 'get',
        url: url
        };
        return   axios.request(config)
        .then((response) => {
            // store.state.articles=response.data;
            store.commit('addArticles',response.data) 
        //    console.log(store.state.articles);          
        })
        .catch((error) => {
        console.log(error);
        });
    }
    onMounted(() => {

        getRecherche()
        getClassification()
    })
    const dialog=ref(false)


    // export default {
    //   data: () => ({
    //     dialog: false,
    //   }),
    // }
  </script>
  