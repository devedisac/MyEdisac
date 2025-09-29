<template>
    
  <div class="container" width="300">
    <v-progress-linear  v-if="store.state.waiting"  color="antiquewhite" indeterminate></v-progress-linear>
    <!-- <div >
      <v-checkbox
        v-model="readonly"
        label="Readonly"
      ></v-checkbox>
    </div> -->
    <v-expansion-panels
    >
        
    </v-expansion-panels>
        
    <v-expansion-panels
      v-model="panel"
      :readonly="false"
      multiple
    >
        <v-expansion-panel>
        <v-expansion-panel-title >ENTETE</v-expansion-panel-title>
        <v-expansion-panel-text>
            <!-- <div class="container"> -->
                <table border="1" cellspacing="0" cellpadding="5">
                <tbody>
                    <tr >
                        <td style="border: 1;" width="300"><img src="C:/etlMyedisacData/adint.png" alt=""></td>
                        <td style="border: 1;" width="600" >
                            <h6>AD INTERNATIONAL</h6>
                            <p>Parc d'activité de la verte rue  52 Allée des Prêles</p>
                            <p>59270 Bailleul - FRANCE</p><p>TVA : FR-14-419-363-916</p>
                            <p>Tel : +33 (0)3 28 42 56 94</p>
                        </td>
                        <td style="border: 1;" width="300">
                            <div><h6>Distributeur de la MARQUE</h6>
                                </div>   
                            <div><img src="C:/etlMyedisacData/woomen.png" alt="" width="300"></div> 
                        </td>
                    </tr>
                    
                </tbody>
            </table>
            <!-- </div> -->
            
        </v-expansion-panel-text>
        </v-expansion-panel> 
    
      <v-expansion-panel>
        <v-expansion-panel-title>Fourisseur</v-expansion-panel-title>
        <v-expansion-panel-text>

            
            <table border="1" cellspacing="0" cellpadding="5">
                <tbody>
                    <tr >
                        <th width="300">DATE :</th>
                        <td width="300"><input type="date" :disabled="authorized" v-model="negoce.fournisseur.date"></td>
                        <th width="300">NOM CLIENT</th>
                        <td width="300"><input type="text" :disabled="authorized" v-model="negoce.fournisseur.nomClient"></td>
                    </tr>
                    <tr >
                        <th >CODE CLIENT :</th>
                        <td > <input type="text" :disabled="authorized" v-model="negoce.fournisseur.codeClient"></td>
                        <th >CODE AGENT </th>
                        <td ><input type="text" :disabled="authorized" v-model="negoce.fournisseur.codeAgent"></td>
                    </tr>
                    <tr >
                        <th >AGENT :</th>
                        <td ><input type="text" :disabled="authorized" v-model="negoce.fournisseur.agent"></td>
                        <th >LIB COMMANDE :</th>
                        <td ><input type="text" :disabled="authorized" v-model="negoce.fournisseur.libCommande"></td>
                    </tr>
                    
                </tbody>
            </table>

         
        </v-expansion-panel-text>
      </v-expansion-panel>

      <v-expansion-panel>
        <v-expansion-panel-title>Client</v-expansion-panel-title>
        <v-expansion-panel-text>
            <table border="1" cellspacing="0" cellpadding="5">
                <tbody>
                    <tr >
                        <th width="300">ENSEIGNE :</th>
                        <td width="300"><input type="text" :disabled="authorized" v-model="negoce.client.enseigne"></td>
                        <th width="300">CONTACT :</th>
                        <td width="300"><input type="text" :disabled="authorized" v-model="negoce.client.contact"></td>
                    </tr>
                    <tr >
                        <th >RAISON SOCIALE :</th>
                        <td ><input type="text" :disabled="authorized" v-model="negoce.client.raisonSociale"></td>
                        <th >EMAIL</th>
                        <td ><input type="email" :disabled="authorized" v-model="negoce.client.email"></td>
                    </tr>
                    <tr >
                        <th >TVA OU SIRET :</th>
                        <td ><input type="text" :disabled="authorized" v-model="negoce.client.tvaSiret"></td>
                        <th >TELEPHONE</th>
                        <td ><input type="tel" :disabled="authorized" v-model="negoce.client.telephone"></td>
                    </tr>
                    <tr >
                        <th >DATE DE LIVRASION :</th>
                        <td ><input  type="date" :disabled="authorized" v-model="negoce.client.dateLivraison"></td>
                        <th >SITE INTERNET :</th>
                        <td ><input type="text" :disabled="authorized" v-model="negoce.client.siteweb"></td>
                    </tr>
                    <tr >
                        <th >ADRESSE DE LIVRAISON * :</th>
                        <td colspan="3" ><input size="6" type="text" :disabled="authorized" v-model="negoce.client.adresseLiv"></td>

                    </tr>
                    <tr >
                        <th >ADRESSE DE FACTURATION :</th>
                        <td colspan="3" ><input size="6" type="text" :disabled="authorized" v-model="negoce.client.adresseFac"></td>

                    </tr>
                    <tr >
                        <th >CONSIGNES / REMARQUES :</th>
                        <td colspan="3"><input type="text" size="6" :disabled="authorized" v-model="negoce.fournisseur.remarque"></td>

                    </tr>
                </tbody>
            </table>
        </v-expansion-panel-text>
      </v-expansion-panel>

      <v-expansion-panel>
        <v-expansion-panel-title>Articles</v-expansion-panel-title>
        <v-expansion-panel-text>
        
            <div>
                <div>
                <table  cellspacing="0" cellpadding="10">
                    <thead>
                        <tr >   
                            <th width="20"></th> 
                            <th width="80">THEME</th> 
                            <th width="20"></th> 
                            <th width="80">ref</th>
                            <th width="100" >dés.</th>
                            <th width="100">COULEUR</th>
                            <th width="400"></th>
                            <th width="100">qte</th>
                            <th width="100">VTE_NEGOCE</th>
                            <th width="100">VTE_EURO</th>
                            <th width="100">totale</th>
                        </tr>
                    </thead>
                </table>
                </div>
            </div>
        
           <div v-for="theme in negoce.articles"><span><v-icon class="iconplus" icon="mdi-plus" @click="dialogaAjout=true;selectArticle()"></v-icon></span>
            {{theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].CODE_THEME}}
            
                <div  v-for="refs in theme" >
                    <table  cellspacing="0" cellpadding="5">
                        <tbody>
                            <tr >
                                <th width="20" ></th>
                                <th width="80" ></th>
                                <!-- <th  width="80" > -->
                                    <!-- <img :src="`${refs[Object.keys(refs)[0]].IMAGENAME?'https://www.edisac.com/images/article_la/'+refs[Object.keys(refs)[0]].IMAGENAME:'http://intranet.edisac.com/images/nopic2.gif'}`" alt="Italian Trulli" width="100%" height="100%"> -->
                                <!-- </th> -->
                                <th width="20"><v-icon v-if="refs[Object.keys(refs)[0]].REFERENCE_Y2==theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].REFERENCE_Y2" class="iconplus" icon="mdi-plus" @click="dialogaAjout=true;selectArticle(refs[Object.keys(refs)[0]].CODE_THEME)"></v-icon></th>
                                <th width="80">{{ refs[Object.keys(refs)[0]].REFERENCE_Y2 }}</th>
                                <th width="100">{{ refs[Object.keys(refs)[0]].DESIGNATION }}</th>
                                <th width="100"><v-icon class="iconplus" icon="mdi-plus" @click="dialogaAjout=true;selectArticle(refs[Object.keys(refs)[0]].CODE_THEME,refs[Object.keys(refs)[0]].REFERENCE_Y2)"></v-icon></th>
                                <th colspan="8"></th>
                            </tr>
                            <tr   v-for="article in refs">
                                <td width="20"></td>
                                <td width="80"></td>
                                <td width="20"></td>
                                <td width="80"></td>
                                <td width="100"></td>
                                <td width="100">{{`${article.CODE_COULEUR}-${article.COULEUR}`}}</td>
                                <td width="400"></td>
                                <td width="100"><input v-model="article.qte" min="0" size="2" type="number" ></td>
                                <td width="100"><input step="0.01" data-type="currency" size="2" v-model="article.VTE_NEGOCE"  min="0"  type="number" ></td>
                                <td width="100"><input step="0.01" data-type="currency" size="2" v-model="article.VTE_EURO"  min="0"  type="number" ></td>
                                <td width="100"><input step="0.01" data-type="currency" size="2" disabled="true" :value="(article.VTE_NEGOCE*article.qte).toFixed(2)" type="number"></td>
                            </tr>
                            <tr style="border-bottom: 0.1em  solid; border-color:lightgrey ;">
                                <td colspan="6" ></td>
                                <td width="100" style="text-align: right;">Sous Totale</td>
                                <td width="100">{{totaleQte(refs)}}</td>
                                <td colspan="2"></td>
                                <td width="100">{{ totaleHt(refs) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                <table>
                    <tbody>
                        <tr>
                            <td width="700"></td>
                            <td width="100" style="text-align: right;">Sous Totale</td>
                            <td width="100">{{totaleQteCde(theme)}}</td>
                            <td width="200"></td>
                            <td width="100" >{{ totaleHtCde(theme) }} <span >€</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
                
           </div>
           <div>
                <table  cellspacing="0" cellpadding="10">
                    <thead>
                        <tr style="border-top: 0.1em  solid; border-color:lightgrey ;">   
                            <th width="20">test</th> 
                            <th width="80"></th> 
                            <th width="20"></th> 
                            <th width="80"></th>
                            <th width="100" ></th>
                            <th width="100"></th>
                            <th width="400"></th>
                            <th width="100"></th>
                            <th width="100"></th>
                            <th width="100"></th>
                            <th width="100"></th>
                        </tr>
                    </thead>
                </table>
            </div>
           
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </div>
  <div class="text-center">
      <v-dialog v-model="dialogaAjout" width="auto" scrollable>
        <v-card  prepend-icon="$error"
        :text="tab=='two'?`Veulliez choisir la référence à ajouter`:`Veuillez saisir la qté de chaque couleur`"
        title="Supression promo"
        >
        <v-card scrollable>
            <v-card-text scrollable>
            <v-tabs-window v-model="tab" scrollable>
                <v-tabs-window-item value="one" >
                    <table>
                        <tbody>
                            
                            <tr v-for="color in articleToAdd" >
                                <td  >
                                    <div class="input-group input-group-sm mb-3">
                                        <span @click="color.qte++" class="input-group-text" id="inputGroup-sizing-sm">{{ color.COULEUR }}</span>
                                        <input v-model="color.qte" min="0" class="form-control form-control-sm" type="number" ></input>
                                    </div>
                                    
                                        
                                </td>
                                
                            </tr>
                            <!-- <tr>
                                <td v-for="color in articleToAdd">
                                    <input v-model="color.qte" min="0" class="form-control form-control-sm" type="number" ></input>
                                </td>
                            </tr> -->
                        </tbody>
                    </table>
                </v-tabs-window-item>

                <v-tabs-window-item value="two">
                   <v-card>
                    <table>
                        <tbody>
                            <tr v-for="refs in articleToAdd">
                                
                                <td  width="300" >
                                    <div class="input-group input-group-sm mb-3">
                                        <span @click="tab='one';selectArticle(refs[Object.keys(refs)[0]].CODE_THEME ,refs[Object.keys(refs)[0]].REFERENCE_Y2 )" class="input-group-text" id="inputGroup-sizing-sm">{{ refs[Object.keys(refs)[0]].REFERENCE_Y2  }}</span>
                                        <input disabled="true" v-model="refs[Object.keys(refs)[0]].DESIGNATION"  class="form-control form-control-sm" type="text" >
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                   </v-card> 
                
                </v-tabs-window-item>
                <v-tabs-window-item value="three">
                <table>
                    <tbody>
                        <tr v-for="theme in articleToAdd" style="margin-top: 1px;">
                            <td   >
                                <div class="input-group input-group-sm mb-3">
                                    <span @click="tab='one';selectArticle(theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].CODE_THEME )" class="input-group-text" id="inputGroup-sizing-sm">{{ theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].CODE_THEME }}</span>
                                    <input disabled="true" v-model="theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].THEME"  class="form-control form-control-sm" type="text" >
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                </v-tabs-window-item>
            </v-tabs-window>
            </v-card-text>
        </v-card>
        <template v-slot:actions>
            <v-btn class="ms-auto" text="Annuler" @click="dialogaAjout = false"></v-btn>
            <v-btn class="ms-auto" text="Ajouter" @click="addArticle();dialogaAjout = false"></v-btn>
        </template>
        </v-card>
      </v-dialog>
    </div> 
</template>
<script setup>
    import { onMounted, ref } from 'vue'
    import axios from 'axios'
    import store from './store'
    let colorFilter=ref()
    let authorized=ref(false)
    let tab=ref()
    let dialogaAjout=ref(false)
  const panel = ref([0, 1])
  const readonly = ref(false)
  let negoce=ref({
        fournisseur:{
            date:'15/09/2025',
            nomClient:'Test',
            codeClient:'code_test',
            agent:'agent_test',
            codeAgent:'code_agent',
            libCommande:'testcommande',
            etablissement:'NEGO'
        },
        client:{
            enseigne:'enseigne',
            raisonSociale:'test',
            tvaSiret:'TVA_TEST',
            dateLivraison:'17/08/2025',
            adresseLiv:'Adresse liv',
            adresseFac:'Adresse Fac',
            contact:'contact_test',
            email:'emailtest',
            telephone:'0769',
            siteweb:'site',
            reMARQUE:'ReMARQUE'
        },
        articles:{
            'ET90':
            {
                '080-0EMAD013':{
                    '1000000000001':
                    {
                        REFERENCE_Y2:'080-0EMAD013',
                        CODE_COULEUR:'001',
                        COULEUR:'Noir',
                        CODEBARRE:'1000000000001',
                        EAN13_Y2:'',CODE_THEME:'ET90',
                        THEME:'SOSOMAO',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:0
                    },
                    '1000000000002':
                    {
                        REFERENCE_Y2:'080-0EMAD013',
                        CODE_COULEUR:'002',
                        COULEUR:'Rouge',
                        CODEBARRE:'1000000000002',
                        EAN13_Y2:'',CODE_THEME:'ET90',
                        THEME:'SOSOMAO',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:2
                    },
                    '1000000000003': {
                        REFERENCE_Y2:'080-0EMAD013',
                        CODE_COULEUR:'003',
                        COULEUR:'Beige',
                        CODEBARRE:'1000000000003',
                        EAN13_Y2:'',CODE_THEME:'ET90',
                        THEME:'SOSOMAO',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:4
                    }
                },
                '080-0EMAD011':{
                    '1000000000001':
                    {
                        REFERENCE_Y2:'080-0EMAD011',
                        CODE_COULEUR:'001',
                        COULEUR:'Noir',
                        CODEBARRE:'',
                        EAN13_Y2:'',CODE_THEME:'ET90',
                        THEME:'SOSOMAO',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:0
                    },
                    '1000000000002':
                    {
                        REFERENCE_Y2:'080-0EMAD011',
                        CODE_COULEUR:'002',
                        COULEUR:'Rouge',
                        CODEBARRE:'',
                        EAN13_Y2:'',CODE_THEME:'ET90',
                        THEME:'SOSOMAO',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:2
                    },
                    '1000000000003': {
                        REFERENCE_Y2:'080-0EMAD011',
                        CODE_COULEUR:'003',
                        COULEUR:'Beige',
                        CODEBARRE:'1000000000003',
                        EAN13_Y2:'',CODE_THEME:'ET90',
                        THEME:'SOSOMAO',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:4
                    }
                }
            },
            'ET102':
            {
                '709-ETRA004S':{
                    '1000000000001':
                    {
                        REFERENCE_Y2:'709-ETRA004S',
                        CODE_COULEUR:'001',
                        COULEUR:'Noir',
                        CODEBARRE:'1000000000001',
                        EAN13_Y2:'',CODE_THEME:'ET102',
                        THEME:'SOSOMA3',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:0
                    },
                    '1000000000002':
                    {
                        REFERENCE_Y2:'709-ETRA004S',
                        CODE_COULEUR:'002',
                        COULEUR:'Rouge',
                        CODEBARRE:'1000000000001',
                        EAN13_Y2:'',CODE_THEME:'ET102',
                        THEME:'SOSOMA3',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:2
                    },
                    '1000000000003': {
                        REFERENCE_Y2:'709-ETRA004S',
                        CODE_COULEUR:'003',
                        COULEUR:'Beige',
                        CODEBARRE:'1000000000003',
                        EAN13_Y2:'',CODE_THEME:'ET102',
                        THEME:'SOSOMA3',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:4
                    }
                },
                
                '709-ETRA022L':{
                    '1000000000001':
                    {
                        REFERENCE_Y2:'709-ETRA022L',
                        CODE_COULEUR:'001',
                        COULEUR:'Noir',
                        CODEBARRE:'1000000000001',
                        EAN13_Y2:'',CODE_THEME:'ET102',
                        THEME:'SOSOMA3',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:0
                    },
                    '1000000000002':
                    {
                        REFERENCE_Y2:'709-ETRA022L',
                        CODE_COULEUR:'002',
                        COULEUR:'Rouge',
                        CODEBARRE:'1000000000001',
                        EAN13_Y2:'',CODE_THEME:'ET102',
                        THEME:'SOSOMA3',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:2
                    },
                    '1000000000003': {
                        REFERENCE_Y2:'709-ETRA022L',
                        CODE_COULEUR:'003',
                        COULEUR:'Beige',
                        CODEBARRE:'1000000000003',
                        EAN13_Y2:'',CODE_THEME:'ET102',
                        THEME:'SOSOMA3',
                        MARQUE:'etrier',
                        DESIGNATION:'Sac à dos',
                        VTE_EURO:59,
                        VTE_NEGOCE:25,
                        qte:4
                    }
                }
            }
        }
    })
  
    let articleToAdd=ref()
    // function filterColor(colorFilter){
    //     let colorArray=[]
    //     for (const key in articleToAdd.value) {
    //         colorArray.push(articleToAdd.value[key].COULEUR)
    //     }
    //     let articleToAddPrime={}
    //     for (const key in articleToAdd.value) {
    //         let regex = new RegExp(colorFilter, "i")
    //         if(colorArray.filter((color)=>{color.match(regex)}).length>0){
    //             articleToAddPrime={...articleToAddPrime,[key]:articleToAdd.value[key]}
    //         }
    //     }
    // }

    function addArticle(){
      for(let art in articleToAdd.value){
        if(articleToAdd.value[art].qte){
            if(!negoce.value.articles[articleToAdd.value[art].CODE_THEME]){
                negoce.value.articles={
                    ...negoce.value.articles,
                       [articleToAdd.value[art].CODE_THEME]: negoce.value.articles[articleToAdd.value[art].CODE_THEME]=
                        {...negoce.value.articles[articleToAdd.value[art].CODE_THEME],
                            [articleToAdd.value[art].REFERENCE_Y2]:{
                                [articleToAdd.value[art].CODEBARRE]:articleToAdd.value[art]
                            }
                        }
                }
                
            }
            else if(!negoce.value.articles[articleToAdd.value[art].CODE_THEME][articleToAdd.value[art].REFERENCE_Y2]){               
                negoce.value.articles[articleToAdd.value[art].CODE_THEME]=
                {...negoce.value.articles[articleToAdd.value[art].CODE_THEME],
                    [articleToAdd.value[art].REFERENCE_Y2]:{
                        [articleToAdd.value[art].CODEBARRE]:articleToAdd.value[art]
                    }
                }
            }else if(!negoce.value.articles[articleToAdd.value[art].CODE_THEME][articleToAdd.value[art].REFERENCE_Y2][articleToAdd.value[art].CODEBARRE]){             
                negoce.value.articles[articleToAdd.value[art].CODE_THEME][articleToAdd.value[art].REFERENCE_Y2]=
                {...negoce.value.articles[articleToAdd.value[art].CODE_THEME][articleToAdd.value[art].REFERENCE_Y2],
                    [articleToAdd.value[art].CODEBARRE]:articleToAdd.value[art]
                }
            }
        }
      }
      
    }
    function selectArticle(theme,codeArticle){
        if(codeArticle){
            // let table=[]
            // for(let i in negoce.value.articles[theme][codeArticle] ){
            // //  table.push(negoce.value.articles[theme][codeArticle][i].CODEBARRE)
            //  table.push(i)
            // }
            tab.value="one"
            for(let art in store.state.articles['731'][theme][codeArticle]){
                // console.log(table);
                // console.log(art,store.state.articles['731'][theme][codeArticle][art]);
                // console.log(table.filter((article)=>{article!=art}).length);
                
                
                // if (table.filter((article)=>{ return article==art}).length==0) {
                    if(store.state.articles['731'][theme][codeArticle][art]&& !store.state.articles['731'][theme][codeArticle][art].qte){
                        store.state.articles['731'][theme][codeArticle][art]={
                        ...store.state.articles['731'][theme][codeArticle][art],qte:0
                        }
                    }  
                // }
                
            }
            articleToAdd.value= store.state.articles['731'][theme][codeArticle]
            
        }else{
            if(theme){
                tab.value="two"
                articleToAdd.value= store.state.articles['731'][theme]  
            }
            else{
                tab.value="three"
                articleToAdd.value= store.state.articles['731']
            }
            
        }
    }
    function totaleQte(params) {
        let qte=0
        for (let el in params){
            qte+=Number(params[el].qte)
        }
        return qte
    }
    function totaleHt(params) {
        let totale=0
        for (let el in params){
            totale+=Number(params[el].qte)*params[el].VTE_NEGOCE
        }
        return totale.toFixed(2)
    }
    function totaleQteCde(params) {
        let qte=0
        for(let el in params){
            for (let el1 in params[el]){
                qte+=Number(params[el][el1].qte)
            }
        }
        return qte
    }
    function totaleHtCde(params) {
        
        let totale=0
        for(let el in params){
            for (let el1 in params[el]){
            totale+=Number(params[el][el1].qte)*params[el][el1].VTE_NEGOCE
        }
        }
        
        return totale.toFixed(2)
    }
    function getArticles(){
        store.commit('updateWaiting')
        let params=
        {   
            marques:'731',
            collections:'H25'
        }
        let url=    `http://my.edisac.com:8282/apimyedisac/articles`
        let config = {
        method: 'get',
        url: url,
        params:params
        };
        return   axios.request(config)
        .then((response) => {
            store.commit('addArticles',response.data) 
            store.commit('updateWaiting')    
        })
        .catch((error) => {
        console.log(error);
        });
        
    }
    onMounted(()=>{
        getArticles()
    })
    
</script>