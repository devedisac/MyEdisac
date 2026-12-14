<template>
    
  <div class="container" width="400" v-if="aAcces(store.state.user, 'frep')">

        <!-- <h4 style="text-align: center;">{{store.state.frep.title.libelle}}</h4>
        <h4 style="text-align: center;">{{ store.state.frep.title.saison }}</h4>
        <h6 style="text-align: center;">{{ store.state.frep.title.dateModif }}</h6>
        <div  class="input-group input-group-sm mb-3">
            <button style="width: 150px;" @click="getCommandeNegoce(numneg)" class="btn btn-outline-secondary" type="button" id="button-addon1">getCommandeNegoce</button>
            <input v-model="numneg"  class="form-control form-control-sm" type="text" >
        </div> -->
         <!-- <th width="100"  style="max-width: 100px; ;border: 0.1em  solid;background-color:#DDE2ED; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"  colspan="3" @click="repartDialog=true;articleRepart={type:'ref',art:ref0(refs)}">
                                        <table border="1">
                                            <tbody>
                                                <tr>
                                                    <td style="max-width: 200px; padding: 0;">
                                                    <div style="overflow-x: auto; white-space: nowrap; max-width: 200px;">
                                                    {{ repartLigne(ref0(refs).repart) }}
                                                    </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    
                                    </th> -->
        
    <!-- </v-card> -->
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
        <!-- <v-expansion-panel>
        <v-expansion-panel-title >ENTETE</v-expansion-panel-title>
        <v-expansion-panel-text>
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
                            <div><h6>Distributeur de la marque</h6>
                                </div>   
                            <div><img src="C:/etlMyedisacData/woomen.png" alt="" width="300"></div> 
                        </td>
                    </tr>
                    
                </tbody>
            </table>  
        </v-expansion-panel-text>
        </v-expansion-panel>  -->
      <!-- <v-expansion-panel>
        <v-expansion-panel-title>Fourisseur</v-expansion-panel-title>
        <v-expansion-panel-text>
            <table border="1" cellspacing="0" cellpadding="5">
                <tbody>
                    <tr >
                        <th width="300">DATE :</th>
                        <td width="300"><input type="date" :disabled="authorized" v-model="frep.fournisseur.date"></td>
                        <th width="300">NOM CLIENT</th>
                        <td width="300"><input type="text" :disabled="authorized" v-model="frep.fournisseur.nomClient"></td>
                    </tr>
                    <tr >
                        <th >CODE CLIENT :</th>
                        <td > <input type="text" :disabled="authorized" v-model="frep.fournisseur.codeClient"></td>
                        <th >CODE AGENT </th>
                        <td ><input type="text" :disabled="authorized" v-model="frep.fournisseur.codeAgent"></td>
                    </tr>
                    <tr >
                        <th >AGENT :</th>
                        <td ><input type="text" :disabled="authorized" v-model="frep.fournisseur.agent"></td>
                        <th >LIB COMMANDE :</th>
                        <td ><input type="text" :disabled="authorized" v-model="frep.fournisseur.libCommande"></td>
                    </tr> 
                </tbody>
            </table>
        </v-expansion-panel-text>
      </v-expansion-panel> -->
      <!-- <v-expansion-panel>
        <v-expansion-panel-title>Client</v-expansion-panel-title>
        <v-expansion-panel-text>
            <table border="1" cellspacing="0" cellpadding="5">
                <tbody>
                    <tr >
                        <th width="300">ENSEIGNE :</th>
                        <td width="300"><input type="text" :disabled="authorized" v-model="frep.client.enseigne"></td>
                        <th width="300">CONTACT :</th>
                        <td width="300"><input type="text" :disabled="authorized" v-model="frep.client.contact"></td>
                    </tr>
                    <tr >
                        <th >RAISON SOCIALE :</th>
                        <td ><input type="text" :disabled="authorized" v-model="frep.client.raisonSociale"></td>
                        <th >EMAIL</th>
                        <td ><input type="email" :disabled="authorized" v-model="frep.client.email"></td>
                    </tr>
                    <tr >
                        <th >TVA OU SIRET :</th>
                        <td ><input type="text" :disabled="authorized" v-model="frep.client.tvaSiret"></td>
                        <th >TELEPHONE</th>
                        <td ><input type="tel" :disabled="authorized" v-model="frep.client.telephone"></td>
                    </tr>
                    <tr >
                        <th >DATE DE LIVRASION :</th>
                        <td ><input  type="date" :disabled="authorized" v-model="frep.client.dateLivraison"></td>
                        <th >SITE INTERNET :</th>
                        <td ><input type="text" :disabled="authorized" v-model="frep.client.siteweb"></td>
                    </tr>
                    <tr >
                        <th >ADRESSE DE LIVRAISON * :</th>
                        <td colspan="3" ><input size="6" type="text" :disabled="authorized" v-model="frep.client.adresseLiv"></td>
                    </tr>
                    <tr >
                        <th >ADRESSE DE FACTURATION :</th>
                        <td colspan="3" ><input size="6" type="text" :disabled="authorized" v-model="frep.client.adresseFac"></td>
                    </tr>
                    <tr >
                        <th >CONSIGNES / REmarqueS :</th>
                        <td colspan="3"><input type="text" size="6" :disabled="authorized" v-model="frep.fournisseur.remarque"></td>
                    </tr>
                </tbody>
            </table>
        </v-expansion-panel-text>
      </v-expansion-panel> -->

      <v-expansion-panel>
        <v-expansion-panel-title>Articles </v-expansion-panel-title>
        <v-expansion-panel-text >
        <!-- <div  class="input-group input-group-sm mb-3"> -->
            <!-- <button style="width: 150px;" @click="getArticles()" class="btn btn-outline-secondary" type="button" id="button-addon1">getmarque</button>
            <input v-model="marque"  class="form-control form-control-sm" type="text" >
            <v-combobox
                clearable
                chips
                multiple
                label="marques"
                :items="store.state.marques"
                v-model="filtreParams.code_marque"
                variant="outlined"
                density="compact"
            ></v-combobox> -->
            <v-row style="margin-top: 10px">
                <v-col  >
                    <v-btn @click="chargerMarque()"
                        color="success"
                    >
                        getmarque
                    </v-btn>
                </v-col>
                
                <v-col  >
                    <v-combobox
                        clearable
                        chips
                        label="Marque"
                        :items="store.state.marques"
                        v-model="filtreParams.code_marque"
                        variant="outlined"
                        density="compact"
                    ></v-combobox> 
                </v-col>
                
                <v-col  >
                   <v-text-field 
                        clearable 
                        type="date" 
                        label="Livraison" 
                        density="compact"
                        variant="outlined"
                        @change.prevent="addDateLivraison($event.target.value)" 
                    >
                    </v-text-field>
                </v-col>
                <v-col  >
                   <v-text-field 
                        v-model="daysRate"
                        clearable
                        type="date"
                        label="Date"
                        density="compact"
                        variant="outlined"
                        :max="aujourdhui"
                        @keydown="e => { if (e.key !== 'Tab') e.preventDefault() }"
                        @click="e => e.target.showPicker?.()"
                        @update:model-value="updateRates()" 
                    >
                    </v-text-field>
                </v-col>
                <v-col  >
                    <!-- <v-combobox 
                        clearable 
                        :items="['EUR','USD','CNY']"
                        label="Devise" 
                        density="compact"
                        variant="outlined"
                        @change.prevent="devise=$event.target.value;updateRates()" 
                    >
                    </v-combobox> -->
                    <v-combobox
                        v-model="devise"
                        clearable
                        :items="['EUR','USD','CNY','TND']"
                        label="Devise"
                        density="compact"
                        variant="outlined"
                        @update:model-value="updateRates()"
                        >
                    </v-combobox>
                </v-col>

                <v-col  >
                  <select v-model="language">
                    <option value="fr">Français</option>    
                    <option value="en">English</option>
                    <option value="nl">Nederlands</option>
                  </select>
                </v-col>
                 
            </v-row>
            
            <!-- <input @change.prevent="addDateLivraison($event.target.value)"  class="form-control form-control-sm" type="date" > -->
        <!-- </div> -->
        <!-- <div class="input-group input-group-sm mb-3">
            <input @change.prevent="addDateLivraison($event.target.value)"  class="form-control form-control-sm" type="date" >
        </div>  -->
            <div style="overflow-y: auto;max-height: 900px;min-height: 300px;">
                <div style="position: sticky;top: 0;z-index: 2">
                    <table  style="border: 0.1em  solid">
                        <thead >
                            <tr >   
                                <th width="100" style="border: 0.1em  solid">theme</th> 
                                <th width="100" style="border: 0.1em  solid;" @click="rechercherArticleStatut={statut:false,msg:''};duppliquerArticleStatut={statut:false,msg:''};rechercherArticle='';dupplicateDialog=true;tab='dup1'" class="iconAdd">
                                    <v-icon class="iconAdd" icon="mdi-content-duplicate" ></v-icon>
                                </th>
                                <th width="100" style="border: 0.1em  solid;">Dés.</th>
                                <th width="100" style="border: 0.1em  solid;">couleur</th>
                                <th width="100" style="border: 0.1em  solid;">taille</th>
                                <th width="100" style="border: 0.1em  solid;" @click="rechercherArticleStatut={statut:false,msg:''};rechercherArticle='';dialogAjout=true;tab='art'" class="iconAdd"><v-icon class="iconAdd" icon="mdi-store-search" ></v-icon></th>
                                <th width="100" style="border: 0.1em  solid;">Statut</th>
                                <th width="100" style="border: 0.1em  solid;"></th>
                                <th width="100" style="border: 0.1em  solid;">Qte</th>
                                <th width="100" style="border: 0.1em  solid;">Prix Négoce</th>
                                <th width="100" style="border: 0.1em  solid;">Prix TTC </th>
                                <th width="100" style="border: 0.1em  solid;">Totale</th>
                            </tr>
                        </thead>
                    </table>
                </div>
                <div  v-for="(theme,codetheme) in store.state.frep.articles"  :key="codetheme">
                    <div style="min-width: 1200px;">
                        <table>
                            <tbody>
                                <tr>
                                    <th width="100" style="background-color:#FFF4D7">marque :</th>
                                    <th width="100" style="background-color:#FFF4D7">{{enteteTheme[codetheme].theme  }}</th>
                                    <th width="100" style="background-color:#FFF4D7">Code marque :</th>
                                    <th width="100" style="background-color:#FFF4D7">{{ enteteTheme[codetheme].code_theme }}</th>
                                    <th width="100" style="background-color:#FFF4D7">Qté marque :</th>
                                    <th width="100" style="background-color:#FFF4D7">{{totaux.themes[codetheme].qte }}</th>
                                    <th width="100" style="background-color:#FFF4D7">Total HT marque :</th>
                                    <th width="200" style="background-color:#FFF4D7">{{totaux.themes[codetheme].totalht.toFixed(2)}} €</th>
                                    <th width="100" style="background-color:#FFF4D7">Total HT Remisé marque :</th>
                                    <th width="200" style="background-color:#FFF4D7">{{totaux.themes[codetheme].totalhtremise.toFixed(2)}} €</th>  
                                </tr>
                                <tr>
                                    <th width="100" style="background-color:#FFF4D7"><span><v-icon class="iconAdd" icon="mdi-plus" @click="dialogAjout=true;selectArticle(enteteTheme[codetheme])"></v-icon></span>{{enteteTheme[codetheme].theme}} : {{totaux.themes[codetheme].qte}} </th>
                                    <th width="100" style="background-color:#FFF4D7">{{ totaux.themes[codetheme].totalht.toFixed(2) }} €</th>
                                    <th width="100" style="background-color:#FFF4D7">{{ totaux.themes[codetheme].totalht.toFixed(2) }} €</th>
                                    <th width="100" style="background-color:#FFF4D7"></th>
                                    <th width="100" style="background-color:#FFF4D7">Composition : </th>
                                    <th width="100" style="background-color:#FFF4D7">{{ enteteTheme[codetheme].code_composition }}</th>
                                    <th width="100" style="background-color:#FFF4D7">Code thème:</th>
                                    <th width="200" style="background-color:#FFF4D7">{{enteteTheme[codetheme].code_theme}} </th>
                                    <th width="100" style="background-color:#FFF4D7">Rayon :</th>
                                    <th width="200" style="background-color:#FFF4D7" colspan="4">{{ enteteTheme[codetheme].code_rayon }} </th>
                                </tr>
                                
                            </tbody>
                            
                        </table>
                        
                    </div>
                
                    <div  v-for="(refs, codeRef) in theme"  :key="codeRef" class="bloc-ref">
                        <table  style="min-width: 1200px;max-width: 1200px;">
                            <tbody style="border: 0.1em  solid;">
                                <tr>
                                    <th width="100"  style="border: 0.1em  solid;background-color:#DDE2ED;">Produit</th>
                                    <th width="50" colspan="1" style="border: 0.1em  solid;background-color:#DDE2ED;" class="iconAdd" @click="dialogAjout=true;selectArticle(ref0(refs),ref0(refs).code_theme)"><v-icon class="iconAdd" icon="mdi-plus" ></v-icon>Réf AD</th>
                                    <!-- <th  width="50" style="border: 0.1em  solid;background-color:#DDE2ED;">Rayon</th>-->
                                    <th  colspan="2" style="border: 0.1em  solid;background-color:#DDE2ED;">Composition</th> 
                                    <th width="50" style="border: 0.1em  solid;background-color:#DDE2ED;">Famille</th>
                                    <th width="50" style="border: 0.1em  solid;background-color:#DDE2ED;">S-Famille</th>
                                    <th :colspan="store.state.dateLivraisons.length+1" style="overflow-y: auto;border: 0.1em  solid;background-color:#DDE2ED;" width="50">
                                        Désignation
                                    </th>
                                    <th  width="100" colspan="2" style="min-width:70px;border: 0.1em  solid;background-color:#DDE2ED;">Désing-Compl
                                    </th>
                                    <th width="70" style="max-width:70px;border: 0.1em  solid;background-color:#DDE2ED;">Poids_Kg</th>
                                    <th width="70" style="max-width:70px;border: 0.1em  solid;background-color:#DDE2ED;">Dimensions</th>
                                    <th width="70" style="max-width:70px;border: 0.1em  solid;background-color:#DDE2ED;">Fournisseur</th>
                                    <th width="70" style="max-width:70px;border: 0.1em  solid;background-color:#DDE2ED;" >
                                        OrigineFab
                                    </th>
                                    <th width="70" style="max-width:70px;border: 0.1em  solid;background-color:#DDE2ED;" >
                                        Cat. Douanie
                                    </th>
                                    <th width="70" style="max-width:70px;border: 0.1em  solid;background-color:#DDE2ED;">
                                        Marchandise
                                    </th>
                                </tr>
                                <tr> 
                                    <th width="100" style="border: 0.1em   solid;background-color:#DDE2ED;" @dblclick="deleteDialog=true;articleToDelete={type:'ref',art:ref0(refs)}"></th>
                                    <th width="100" colspan="1" style="border: 0.1em  solid;background-color:#DDE2ED;" @dblclick="newRef=ref0(refs);tab='seven';dialogAjout=true;modifRef=true" class="iconAdd">
                                        <input size="10" v-model="ref0(refs).reference_y2" @change="setInfoArticles('reference_y2',ref0(refs),ref0(refs).reference_y2)">
                                    </th>
                                    <th colspan="2" style="max-width:  100px; overflow: hidden ;border: 0.1em  solid;background-color:#DDE2ED;">
                                        <select style="width: 100%; text-align: center; text-align-last: center; overflow: hidden ;text-overflow: ellipsis; white-space: nowrap;"
                                                v-model="ref0(refs).code_composition"
                                                @focus="compoOuvert = ref0(refs).code_composition"
                                                @change="setInfoArticles('code_composition', ref0(refs), $event.target.value)">
                                            <option v-for="comp in store.state.compositions" :key="comp.code" :value="comp.code">
                                                {{ comp.libelle }}
                                            </option>
                                        </select>
                                    </th>
                                    <th class="iconAdd"  width="50" style="border: 0.1em  solid;background-color:#DDE2ED;"
                                        @click="dialogAjout=true;tab='eight';classifications={type:'code_famille',art:ref0(refs),tab:familleTab.filter((el)=>{ return el.code.match(new RegExp(`^${(ref0(refs)?.code_rayon ?? '')}`))})}">
                                        {{ ref0(refs).code_famille }}
                                    </th>
                                    <th class="iconAdd"  @click="dialogAjout=true;tab='eight';classifications={type:'code_sousfamille',art:ref0(refs),tab:sousFamilleTab.filter((el)=>{ return el.code.match(new RegExp(`^${(ref0(refs)?.code_famille ?? '')}`))})}" width="50" style="border: 0.1em  solid;background-color:#DDE2ED;">
                                        {{ ref0(refs).code_sousfamille }}
                                    </th>
                                    
                                    <!-- <th class="iconAdd"   style="border: 0.1em  solid;background-color:#DDE2ED;"
                                        @click="dialogAjout=true;tab='eight';classifications={type:'code_rayon',art:ref0(refs),tab:rayonTab}">
                                        {{ ref0(refs).code_rayon }}
                                    </th> -->
                                    
                                    
                                    
                                   
                                    <!-- <th  style="max-width: 50px; overflow: hidden ;border: 0.1em  solid;background-color:#DDE2ED;">
                                        <select style="width: 100%; text-align: center; text-align-last: center;"
                                                v-model="ref0(refs).code_composition"
                                                :title="store.state.compositions.find(c => c.code === ref0(refs).code_composition)?.libelle"
                                                @change="setInfoArticles('code_composition', ref0(refs), $event.target.value)">
                                            <option v-for="comp in store.state.compositions" :key="comp.code" :value="comp.code">
                                                {{ comp.code === ref0(refs).code_composition ? comp.code : comp.libelle }}
                                            </option>
                                        </select>
                                    </th> -->
                                    <th :colspan="store.state.dateLivraisons.length+1" style="border: 0.1em  solid;background-color:#DDE2ED;max-width: 200;" width="50">
                                        {{ store.state.sousFamillesObj[ref0(refs)?.code_sousfamille]?.[language] }}
                                    </th>
                                    <th max-width="100" colspan="2" style=" max-width: 100px; overflow: hidden ;border: 0.1em  solid;background-color:#DDE2ED;" >
                                        
                                        <select   id="designCompl" name="designCompl"
                                            style="width: 100%; text-align: center; text-align-last: center;"
                                            :value="ref0(refs)?.designCompl?.code"
                                            @focus="desigComplOuvert = ref0(refs).designCompl"
                                            @change="setInfoArticles('designation',ref0(refs),$event.target.value)"
                                            >
                                            <!-- <option v-if="ref0(refs).designCompl" value=""></option> -->
                                            <option v-for="design in store.state.designCompl[ref0(refs).code_rayon]" 
                                                :value="design.code" :key="design.code">{{ design[language] }}
                                            </option>
                                        </select>
                                    </th>
                                    <th width="70" style="border: 0.1em  solid;background-color:#DDE2ED;">
                                        <input size="4" v-model="ref0(refs).poidsnet" @change="setInfoArticles('poidsnet',ref0(refs),ref0(refs).poidsnet)">   
                                    </th>
                                    <th width="70" style="border: 0.1em  solid;background-color:#DDE2ED;">
                                        <input size="9" v-model="ref0(refs).dimension" @change="setInfoArticles('dimension',ref0(refs),ref0(refs).dimension)">
                                    </th>
                                    <th width="70" style="border: 0.1em  solid;background-color:#DDE2ED;">
                                        <input size="10" v-model="ref0(refs).code_fourn" @change="setInfoArticles('code_fourn',ref0(refs),ref0(refs).code_fourn)">
                                    </th>
                                   
                                    <th  style="max-width: 70px; overflow: hidden ;border: 0.1em  solid;background-color:#DDE2ED;">
                                        <select style="width: 100%; text-align: center; text-align-last: center;; overflow: hidden ;text-overflow: ellipsis; white-space: nowrap;"
                                            v-model="ref0(refs).code_paysorigine"
                                            @focus="paysOuvert = ref0(refs).reference_y2" 
                                            @change="setInfoArticles('code_paysorigine',ref0(refs),$event.target.value)">
                                            <option v-for="pays in store.state.countries" :value="pays.code">{{ pays.libelle }}</option>
                                           
                                        </select>
                                    </th>
                                    <th   style="border: 0.1em  solid;background-color:#DDE2ED;">
                                        <input size="10" v-model="ref0(refs).code_catdouanie" @change="setInfoArticles('code_catdouanie',ref0(refs),ref0(refs).code_catdouanie)">
                                    </th>
                                    <th  style="max-width: 70px; overflow: hidden ;border: 0.1em  solid;background-color:#DDE2ED;">
                                        <select style="width: 100%; text-align: center; text-align-last: center;"
                                         v-model="ref0(refs).calcprart"
                                         @change="setInfoArticles('calcprart',ref0(refs),$event.target.value)">
                                            <option v-for="type in store.state.typeMarchandise" :value="type.code">{{ type.libelle }}</option>
                                           
                                        </select>
                                        <!-- {{ ref0(refs).calcprart }} -->
                                    </th>
                                </tr>
                                <tr>
                                    <th width="100"  style="border: 0.1em solid; background-color:#E6F3E6;">Image</th>
                                    <th width="50" :colspan="ref0(refs).taille?1:3"  style="border: 0.1em  solid; background-color:#E6F3E6;" class="iconAdd"  @click="dialogAjout=true;selectArticle(ref0(refs),ref0(refs).code_theme,ref0(refs).reference_y2)" ><v-icon icon="mdi-plus" ></v-icon>couleur </th>
                                    <th v-if="ref0(refs).taille" width="50" style="border: 0.1em  solid; background-color:#E6F3E6;">Taille</th>
                                    <th v-if="ref0(refs).taille" width="50" style="border: 0.1em  solid; background-color:#E6F3E6;">T. Fourn</th>
                                    <th width="50" style="border: 0.1em  solid; background-color:#E6F3E6;">Repart</th>
                                    <th width="50" style="border: 0.1em  solid; background-color:#E6F3E6;">Collect.</th>
                                    <th v-for="date in store.state.dateLivraisons" style="border: 0.1em  solid; background-color:#E6F3E6;" width="40" @dblclick="deleteDialog=true;articleToDelete={type:'date',art:date}">{{date.length!=8? excelDateToYYYYMMDD(date).substring(2,8):date.substring(2,8) }}</th>
                                    <th width="50" style="border: 0.1em  solid; background-color:#E6F3E6;">Qte</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Achat Devise</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Prix Achat HT</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Remise ligne</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Prix revient</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Prix Public</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Prix Promo</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Prix Négoce</th>
                                    <th width="70" style="border: 0.1em  solid; background-color:#E6F3E6;">Total Achat HT</th>
                                </tr>
                                <tr >
                                    <th  :rowspan="Object.keys(refs).length+2" valign="top" style="border: 0.1em  solid;background-color:#B0C4E9;" width="100">
                                        <img loading="lazy" style="border: 1px solid grey;padding: 1px;" @click="imageDialog=true;srcImage=`https://www.edisac.com/images/article_la/${ref0(refs).imagename}`" v-if="ref0(refs).imagename" :src="`https://www.edisac.com/images/article_la/${ref0(refs).imagename}`"  width="100px" height="70px">
                                    
                                    </th>
                                    <th :colspan="ref0(refs).taille?1:3" width="100"  style="background-color:#B0C4E9;max-height: 10px;" >{{ getColorNumber(refs).color }}</th>
                                    <th v-if="ref0(refs).taille" width="50" style="border: 0.1em  solid;background-color:#B0C4E9;">{{getColorNumber(refs).taille}}</th>
                                    <th v-if="ref0(refs).taille" width="50" style="border: 0.1em  solid;background-color:#B0C4E9;">T. Fourn</th>
                                    <th width="50" style="border: 0.1em  solid; background-color:#B0C4E9;"
                                        @click="repartDialog=true;articleRepart={type:'ref',art:ref0(refs)}">Repart</th>
                                    <th width="50" style="border: 0.1em  solid; background-color:#B0C4E9;">
                                        <select name="collections" id="collections" 
                                            v-model="ref0(refs).collection" @change="setInfoArticles('collection',ref0(refs),ref0(refs).collection)">
                                            <option  v-for="key in collections">{{key}}</option>
                                        </select>
                                    </th>
                                    <th v-for="date in store.state.dateLivraisons" :key="date" style="border: 0.1em  solid;background-color:#B0C4E9;" width="40">{{totaux.refs[codetheme][codeRef].parDate[date]}}</th>
                                    <th width="50" style="border: 0.1em  solid;background-color:#B0C4E9;">{{totaux.refs[codetheme][codeRef].qte}}</th>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;"><input size="6" v-model="ref0(refs).achat_devise" @change="setPrices('achat_devise',ref0(refs),ref0(refs).achat_devise)"><span >{{ getdevise(devise)  }}</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;"><input size="6" v-model="ref0(refs).achat_euro" @change="setPrices('achat_euro',ref0(refs),ref0(refs).achat_euro)"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;"><input size="6" v-model="ref0(refs).remise_ligne" @change="setPrices('remise_ligne',ref0(refs),ref0(refs).remise_ligne)"><span >%</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;">{{ ((1-(ref0(refs).remise_ligne?ref0(refs).remise_ligne:0)/100)*ref0(refs).achat_euro).toFixed(2) }}<span > €</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;"><input size="6" v-model="ref0(refs).vte_euro" @change="setPrices('vte_euro',ref0(refs),ref0(refs).vte_euro)"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;"><input size="6" v-model="ref0(refs).prix_promo" @change="setPrices('prix_promo',ref0(refs),ref0(refs).prix_promo)"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;"><input size="6" v-model="ref0(refs).prix_negoce" @change="setPrices('prix_negoce',ref0(refs),ref0(refs).prix_negoce)"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;background-color:#B0C4E9;">
                                        {{ totaux.refs[codetheme][codeRef].totalht.toFixed(2) }} 
                                        <span > {{ getdevise(devise)  }}</span></td>
                                </tr>
                                
                                <tr v-for="article in lignesTriees[codetheme][codeRef]" :key="article.codebarre" :style="[article.statut=='new'?{'background-color':'orange'}:{'color':'green'}]">
                                    <td width="100"  :colspan="ref0(refs).taille?1:3" style="border: 0.1em  solid;"><span @dblclick="deleteDialog=true;articleToDelete={type:'color',art:article}">{{`${article.code_couleur}-${article.couleur}`}}</span></td>
                                    <td v-if="ref0(refs).taille" width="50"  style="border: 0.1em  solid;" >{{article.taille}}</td>
                                    <td v-if="ref0(refs).taille" width="50" style="border: 0.1em  solid;" >{{article.taille}}</td>
                                    <td width="50" class="iconAdd" style="border: 0.1em  solid;" @click="repartDialog=true;articleRepart={type:'color',art:article}">Repart</td>
                                    <td width="50" class="iconAdd" style="border: 0.1em  solid;">
                                        <select name="collections" id="collections" v-model="article.collection">
                                            <option  v-for="key in collections">{{key}}</option>
                                        </select>
                                    </td>
                                    <td v-for="date in store.state.dateLivraisons" :key="date" width="40" :style="[article[date]&&article[date].export?{'background-color':'orange','border': '0.1em solid'}:{'border': '0.1em solid'}]"><input min="0" size="6" style="width: 90%" :disabled="article[date]&&article[date].export" type="number" v-model="article[date].qte"></td>
                                    <td width="40" style="border: 0.1em  solid;">{{ qteDateLivraison(article) }}</td>
                                    <td width="70" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" v-model="article.achat_devise" @change="setPrices('achat_devise_dim',article,article.achat_devise)"><span >{{ getdevise(devise) }}</span></td>
                                    <td width="70" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" v-model="article.achat_euro"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" v-model="article.remise_ligne"><span >%</span></td>
                                    <td width="70" style="border: 0.1em  solid;">{{ ((1-(article.remise_ligne?article.remise_ligne:0)/100)*article.achat_euro).toFixed(2) }}<span > €</span></td>
                                    <td width="70" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" v-model="article.vte_euro"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" v-model="article.prix_promo"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" v-model="article.prix_negoce"><span >€</span></td>
                                    <td width="70" style="border: 0.1em  solid;">
                                        <!-- <input min="0" step="2" size="6" disabled style="width: 70%;" type="number" :value="> -->
                                        {{ (qteDateLivraison(article)*article.achat_euro).toFixed(2) }} 
                                        <span > {{ getdevise(devise)  }}</span>
                                    </td>
                                </tr>
                                
                            </tbody>
                            
                        </table>
                    </div>
                </div>
            </div>
            <div >
                
                <table  cellspacing="0" cellpadding="10" style="min-width: 1200px;max-width: 1200px;">
                    <tbody  style="border: 0.1em  solid;">
                        <tr >
                            <td width="100" rowspan="6" colspan="6" style="border: 0.1em  solid;" >
                                <!-- <Pie   :data="chartData" :options="chartOptions" /> -->
                               <FrepPieChart @click="statDialog=true" :frep="store.state.frep" :statDialog="statDialog" />
                            </td>
                            <td colspan="5" height="20">  </td> 
                        </tr>
                        <tr >   
                            <td width="100"></td>
                            <th width="100">TOTAL QUANTITES :</th>
                            <th width="100">{{ totalCommande(store.state.frep.articles).qte}}</th>
                            <th width="200" style="text-align: right; ">TOTAL CDE HT :</th>
                            <th width="100">{{ totalCommande(store.state.frep.articles).totalht }}€</th>
                        </tr>
                        <tr > 
                            <td width="100"></td>
                            <th width="100"></th>
                            <th width="100"></th>
                            <th width="100" style="text-align: right; ">FRAIS DE PORT:</th>
                            <th width="100" ><input min="0"  size="2" style="width: 70px;" type="number" v-model="store.state.frep.fraisPort">€</th>
                        </tr>
                        <tr >   
                            <td width="400"></td>
                            <th width="100" ></th>
                            <th width="100" ></th>
                            <th width="200" style="text-align: right; ">TOTAL CDE HT :</th>
                            <th width="100">{{ (Number(totalCommande(store.state.frep.articles).totalht)+Number(store.state.frep.fraisPort)).toFixed(2) }}€</th>
                        </tr>
                        
                    </tbody>
                </table>
            </div>
            
            <!-- <div>
                <table  cellspacing="0" cellpadding="10">
                    <tbody >
                        <tr>
                            <td width="600" style="text-align: center ;border: 0.1em  solid;">CONDITIONS COMMERCIALES NEGOCE - 2026 France métropolitaine (hors Corse) et Belgique</td>
                            <td width="100"></td>
                            <td width="500"  >Je reconnais avoir reçu et pris connaissance des CONDITIONS GENERALES DE VENTE</td>
                        </tr>
                    </tbody>
                </table>
            </div> -->
            
            
            <!-- <div>
                <table  cellspacing="0" cellpadding="10">
                    <tbody >
                         <tr>
                            <td width="100"   > </td>
                            <td width="100"  > </td>
                            <td width="100"   > </td>
                            <td width="100"   > </td>
                            <td width="100"   > </td>
                            <td width="100"   > </td>
                            <td width="100"   > </td>
                            <td  width="500"  rowspan="3">
                                <div style="border: 0.1em  solid;" v-if="store.state.frep.signature.exist" >
                                    <v-card v-if="store.state.frep.signature.exist"  >
                                        <img :src="store.state.frep.signature.link" ></img>
                                    </v-card>
                                </div>
                                <Vue3Signature  v-if="!store.state.frep.signature.exist" style="border: 0.1em  solid;"  ref="signature1" :sigOption="state.option" :w="'500px'" :h="'100px'">
                                </Vue3Signature>
                                
                            </td>
                        </tr> 
                        <tr>
                            <td width="100" height="20" style="border: 0.1em  solid;" >coef 2.8</td>
                            <td width="100"  style="border: 0.1em  solid;" >MIN COMMANDE MEP</td>
                            <td width="100"  style="border: 0.1em  solid;" >FRANCO MEP</td>
                            <td width="100"  style="border: 0.1em  solid;" >MIN REA</td>
                            <td width="100"  style="border: 0.1em  solid;" >FRANCO REA</td>
                            <td width="100"  style="border: 0.1em  solid;" >PORT</td>
                            <td width="100"   > </td>
                        </tr>
                        <tr>
                            <td width="100" height="20" style="border: 0.1em  solid;" >MAROQUINERIES</td>
                            <td width="100"  style="border: 0.1em  solid;" >500 € HT</td>
                            <td width="100"  style="border: 0.1em  solid;" >1000 € HT</td>
                            <td width="100"  style="border: 0.1em  solid;" >250 € HT</td>
                            <td width="100"  style="border: 0.1em  solid;" >250 € HT</td>
                            <td width="100"  style="border: 0.1em  solid;" >20 € HT</td>
                            <td width="100"   > </td>
                        </tr>
                        
                    </tbody>
                </table>
            </div> -->
            <div>
                <table  cellspacing="0" cellpadding="10">
                    <tbody >
                        <tr>
                            <td width="600"></td>
                            <td width="100"></td>
                            <td width="500" >
                                <!-- <v-bottom-sheet inset>
                                    <template v-slot:activator="{ props: activatorProps }">
                                        <v-btn v-if="!store.state.frep.signature.exist"  v-bind="activatorProps" @click="save('./image.jpeg')" text="Signer"></v-btn>
                                    </template>
                                    <v-card
                                        title="Signature"
                                        text="Votre signature a été pris en compte!"
                                    ></v-card>
                                </v-bottom-sheet> -->
                            </td>
                        </tr>
                         
                    </tbody>
                </table>
            </div>
        
        <div style="text-align: center;">
             <v-row >
                <v-col cols="12"  md="1">
                    <v-btn @click="sendCommandeFrep()" color="success" :loading="envoiEnCours"> Valider</v-btn>

                </v-col> 
                <v-col cols="12"  md="1">
                    <v-btn @click="nouvelleCommande()" color="warning"> Nouvelle</v-btn>
                </v-col> 
             </v-row>
        </div>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </div>
  <div class="text-center" >
      <v-dialog v-model="dialogAjout" width="auto" >
        <v-card  :prepend-icon="tab!='art'?'mdi-plus':'mdi-store-search'" 
        :text="tab=='art'?`Veulliez saisir l'article à ajouter`:(tab=='three'?`Veulliez choisir le thème à ajouter`:(tab=='two'?`Veulliez choisir la référence à ajouter`:`Veuillez saisir la qté de chaque couleur`))"
        :title="tab!='art'?'Ajout Articles':'Recherche Article'"
        >
        <v-card >
            <v-card-text >
            <div v-if="tab=='art'" class="input-group input-group-sm mb-3">
                <input size="5"  v-model="rechercherArticle"  class="form-control form-control-sm" type="text" :style="[rechercherArticleStatut.statut?{'color':'red'}:{}]"> 
            </div>
            <div v-if="tab!='art'&&tab!='sixe'" class="input-group input-group-sm mb-3" height="10px">
                <button v-if="tab!='sixe'&&tab!='four'&&tab!=='two'" @click="addColor();tab='four'" class="btn btn-outline-secondary" type="button" id="button-addon1"><v-icon icon="mdi-plus" ></v-icon></button>
                <button v-if="tab!='sixe'&&tab!='four'&&tab=='two'" @click="addReference()" class="btn btn-outline-secondary" type="button" id="button-addon1">ref</button>
                <button v-if="tab=='four'" @click="goToColor()" class="btn btn-outline-secondary" type="button" id="button-addon1"><v-icon icon="mdi-plus" ></v-icon></button>
                <input   v-model="rechercher" placeholder="Faire une recherche"  class="form-control form-control-sm" type="text" >
                <div v-if="tab=='one'">
                    <input v-model="EAN13Choice" style="margin: 0.4rem;" type="checkbox" id="scales" name="scales" checked />
                    <label style="font:1rem Fira Sans,sans-serif;" for="scales">ean13</label>
                </div>
            </div>
            <v-card v-if="colorsToAddTabFilterSelected.length>0&&tab!='sixe'">
                <v-card  >
                    <!-- <v-card class="scroll-box" > -->
                        <v-card-text style="width: 400px;  overflow-y: auto; border: 1px solid #ccc;padding: 16px;" >
                            <!-- <v-row dense> -->
                                <v-row dense>
                                    <v-col  cols="6" v-for="color in colorsToAddTabFilterSelected">
                                        <v-chip @click="colorsToAddTabFilterSelected=colorsToAddTabFilterSelected.filter((el)=>el.code_couleur!=color.code_couleur)" style="width: 170px;">
                                            {{ color.code_couleur }} - {{ color.couleur }}
                                        </v-chip>
                                        <v-chip size="x-small" v-for="taille in taillesToAddTabFilterSelected"  
                                            @click="taillesToAddTabFilterSelected=taillesToAddTabFilterSelected.filter((el)=>el.code_taille!=taille.code_taille)">
                                        {{ taille.taille }}
                                        </v-chip>
                                    </v-col>
                                </v-row>
                                <!-- <div v-for="color in colorsToAddTabFilterSelected" style="margin-top: 1px;"> -->
                                    <!-- <div  class="input-group input-group-sm mb-3">
                                        <button style="width: 150px;" @click="colorsToAddTabFilterSelected=colorsToAddTabFilterSelected.filter((el)=>el.code_couleur!=color.code_couleur)"  class="btn btn-outline-secondary" type="button" id="button-addon1">{{ color.code_couleur  }}</button>
                                        <input disabled="true" v-model="color.couleur"  class="form-control form-control-sm" type="text" >
                                    </div> -->
                                    <!-- <v-chip @click="colorsToAddTabFilterSelected=colorsToAddTabFilterSelected.filter((el)=>el.code_couleur!=color.code_couleur)" style="width: 170px;">
                                        {{ color.code_couleur }} - {{ color.couleur }}
                                    </v-chip>
                                    <v-chip size="x-small" v-for="taille in taillesToAddTabFilterSelected"  style="width:30px"
                                        @click="taillesToAddTabFilterSelected=taillesToAddTabFilterSelected.filter((el)=>el.code_taille!=taille.code_taille)">
                                    {{ taille.taille }}
                                    </v-chip> -->
                                <!-- </div> -->
                            <!-- </v-row> -->
                            <!-- <v-row dense> -->
                                <!-- <v-col  cols="12" v-for="taille in taillesToAddTabFilterSelected">
                                    <div class="input-group input-group-sm mb-1">
                                        <button @click="taillesToAddTabFilterSelected=taillesToAddTabFilterSelected.filter((el)=>el.code_taille!=taille.code_taille)"   class="btn btn-outline-secondary" type="button" id="button-addon1">{{ taille.code_taille }}</button>
                                    </div>
                                </v-col> -->
                            <!-- </v-row> -->
                        </v-card-text>
                   <!-- </v-card>  -->
                    <!-- <v-container class="bg-lightblue py-6" > -->
                        <!-- <v-row dense> -->
                            <!-- <v-col  :cols="colorsToAddTabFilterSelected.length>1?2:6" v-for="color in colorsToAddTabFilterSelected"> -->
                                <!-- <div class="input-group input-group-sm mb-1"> -->
                                    <!-- <button @click="colorsToAddTabFilterSelected=colorsToAddTabFilterSelected.filter((el)=>el.code_couleur!=color.code_couleur)"   class="btn btn-outline-secondary" type="button" id="button-addon1">{{ color.code_couleur }}</button> -->
                                    <!-- <button style="width:200px;" @click="colorsToAddTabFilterSelected=colorsToAddTabFilterSelected.filter((el)=>el.code_couleur!=color.code_couleur)" class="btn btn-outline-secondary" type="button" id="button-addon1"><span style="width:90px;text-align: left;">{{ color.code_couleur }}</span>-<span style="width:110px;">{{ color.couleur }}</span></button> -->
                                    <!-- <input  disabled v-model="color.couleur"  class="form-control form-control-sm" type="text" > -->
                                <!-- </div> -->
                            <!-- </v-col> -->
                        <!-- </v-row> -->
                        
                    <!-- </v-container> -->
                </v-card>
            </v-card>
            <div v-if="rechercherArticleStatut.statut" style="text-align: center;color: red;">
                <p>{{ rechercherArticleStatut.msg }}</p>
            </div>
            <v-tabs-window v-model="tab" >
                <v-tabs-window-item value="one">
                    <v-card class="scroll-box">
                        <table height="auto">
                            <tbody>
                                <tr>
                                    <td>
                                        <div class="input-group input-group-sm mb-3" style="position: sticky;  top: 0;  z-index: 2;">
                                            <div style="width: 250px;" ></div>
                                            <input disabled v-if="EAN13Choice" width="120px">
                                            <p  v-for="date in store.state.dateLivraisons" style="width: 100px; background-color: antiquewhite;;" >{{ date.length!=8? excelDateToYYYYMMDD(date):date }}</p>
                                            <div style="width: 50px;" ></div>
                                            <div style="margin-top: 8px;margin-left: 8px; background-color: antiquewhite;"></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr  v-for="color in trierParCouleurEtTaille(articleToAddTabFilter)" >
                                    <td  >
                                        <div  class="input-group input-group-sm mb-3">
                                            <button
                                                :class="{
                                                    'btn-new': color?.new === 'nouveau',
                                                    'btn-find': articleFinded && (color?.ean13_y2 === articleFinded || color?.codebarre === articleFinded)
                                                }"
                                                :style="!(color.new && color.new == 'nouveau') ? { width: '250px' } : {}"
                                                @click="addQte(color)" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ `${color.taille?color.code_couleur+"-"+color.couleur+"-"+color.taille:color.code_couleur+"-"+color.couleur}` }}</button>
                                            <input  v-if="EAN13Choice" :style="[checkingEAN13(color.ean13_y2).erreur?{'color':'red','width': '120px'}:{'color':'green','width': '120px'}]" v-model="color.ean13_y2"  class="form-control form-control-sm" type="text" ></input>
                                            <input v-for="date in store.state.dateLivraisons" style="width: 100px;" v-model="color[date].qte"  min="0" class="form-control form-control-sm" type="number" ></input>
                                            <button style="width: 50px;" @click="ean13Attribution(color)" class="btn btn-outline-secondary" type="button" id="button-addon1">ean</button>
                                            <span ><v-icon style="margin-top: 8px;margin-left: 8px;" :icon="etatStock(color).icon" size="small" :color="etatStock(color).color"></v-icon></span>
                                        </div>
                                        <p  v-if="EAN13Choice&&checkingEAN13(color.ean13_y2).erreur" style="color:red;height: 2px;text-align: center;">Vérifiez le code ean13</p>  
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </v-card>   
                </v-tabs-window-item>
                <v-tabs-window-item value="two" scrollable>
                   <v-card class="scroll-box">
                    <table height="auto">
                        <tbody>
                            <tr v-for="ref in articleToAddTabFilter">
                                <td >
                                    <div class="input-group input-group-sm mb-3">
                                        <button style="width: 150px;" @click="tab='one';selectArticle(ref,ref.code_theme,ref.reference_y2 )" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ ref.reference_y2  }}</button>
                                        <input disabled style="width: 150px;" v-model="ref.ref_fourn"  class="form-control form-control-sm" type="text" >
                                        <input disabled style="width: 150px;" v-model="ref.designation"  class="form-control form-control-sm" type="text" >
                                   </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                   </v-card> 
                </v-tabs-window-item>
                <v-tabs-window-item value="three" height="400">
                    <v-card class="scroll-box">
                        <div v-for="theme in articleToAddTabFilter" style="margin-top: 1px;">
                            <div  class="input-group input-group-sm mb-3">
                                <button style="width: 150px;" @click="tab='one';selectArticle(theme,theme.code_theme)" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ theme.code_theme  }}</button>
                                <input disabled="true" v-model="theme.theme"  class="form-control form-control-sm" type="text" >
                            </div>
                        </div>
                    </v-card>
                </v-tabs-window-item>
                <v-tabs-window-item value="four" scrollable >
                   <v-card class="scroll-box" >
                        <v-card-text>
                            <div v-for="color in colorsToAddTabFilter" style="margin-top: 1px;">
                                <div  class="input-group input-group-sm mb-3">
                                    <button style="width: 150px;" @click="addSelectedColor(color)" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ color.code_couleur  }}</button>
                                    <input disabled="true" v-model="color.couleur"  class="form-control form-control-sm" type="text" >
                                </div>
                            </div>
                        </v-card-text>
                   </v-card> 
                </v-tabs-window-item>
                <v-tabs-window-item value="five" scrollable>
                   <v-card class="scroll-box" style="width: 400px;">
                        <v-card elevation="4"  >
                            <v-card-text>
                            <v-row dense>
                                <v-col  col="1" >
                                    <v-chip  
                                        v-for="taille in taillesToAddTabFilter" 
                                        @click="addSelectedtaille(taille)" 
                                        :style="[taillesToAddTabFilterSelected.filter(el=>el.code_taille==taille.code_taille).length!=0?{'color':'green','margin': '1px'}:{'margin': '1px'}]">
                                        {{ taille.taille }}
                                    </v-chip>
                                    <!-- <div  class="input-group input-group-m">
                                        <button  @click="addSelectedtaille(taille)" class="btn btn-outline-secondary" style="width:60px" type="button" id="button-addon1">{{ taille.taille }}</button>
                                     </div> -->
                                </v-col>
                            </v-row>
                            </v-card-text>
                        </v-card>
                   </v-card> 
                </v-tabs-window-item>
                <v-tabs-window-item value="sixe">
                   <v-card class="scroll-box">
                        
                        <div class="input-group input-group-sm mb-3" style="position: sticky;text-align: center;  top: 0;  z-index: 2;">
                            <div style="width: 50px;" ></div>
                            <div style="width: 150px;background-color: antiquewhite;text-align: center;" >Code</div>
                            <div style="width: 150px;background-color: antiquewhite;text-align: center;" >couleur</div>
                        </div>
                        <div v-for="color in colorsToAddTabFilterSelected" class="input-group input-group-sm mb-3">
                            <button style="width: 50px;" @click="deleteNewColor(color)" class="btn btn-outline-secondary" type="button" id="button-addon1"><v-icon icon="mdi-delete-forever" ></v-icon></button>
                            <input disabled style="width: 150px;" v-model="color.code_couleur"  class="form-control form-control-sm" type="text" >
                            <input disabled style="width: 150px;" v-model="color.couleur"  class="form-control form-control-sm" type="text" >
                        </div>
                        <div  class="input-group input-group-sm mb-3">
                            <button style="width: 50px;" @click="addNewColor()" class="btn btn-outline-secondary" type="button" id="button-addon1"><v-icon icon="mdi-plus" ></v-icon></button>
                            <input style="width: 150px;" v-model="newColor.code_couleur"  class="form-control form-control-sm" type="text" >
                            <input style="width: 150px;" v-model="newColor.couleur"  class="form-control form-control-sm" type="text" >
                        </div>    
                    </v-card>
                </v-tabs-window-item>
                <v-tabs-window-item value="seven">
                   <v-card class="scroll-box" style="width:400px;height:450px;">
                        <v-row dense>
                            <v-col  cols="6">
                                <v-text-field  density="compact"  label="Ref AD Int" @input="newRef.reference_y2 = newRef.reference_y2.toUpperCase()"  v-model="newRef.reference_y2" variant="outlined" :rules="rules(newRef.reference_y2,'Ref AD INT','')" :style="[newRef.reference_y2?{'color':'green'}:{'color':'red'}]"></v-text-field>
                            </v-col>
                            <v-col  cols="6">
                                <v-combobox density="compact"  label="Sous-Famille" :items="sousFamilleTabFilter" v-model="newRef.code_sousfamille" variant="outlined" :rules="rules(newRef.code_sousfamille,'SousFamille','')" :style="[newRef.code_sousfamille?{'color':'green'}:{'color':'red'}]"></v-combobox>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col  cols="12">
                                <v-text-field density="compact"  label="Désignation" v-model="newRef.designation"  variant="outlined" :rules="rules(newRef.designation,'Désignation','')" :style="[newRef.designation?{'color':'green'}:{'color':'red'}]"></v-text-field>
                            </v-col>
                        </v-row>
                        
                        <v-row dense>
                            <v-col  cols="6" >
                                <v-combobox density="compact"  label="Marque" :items="itemsmarques" v-model="newRef.code_marque" variant="outlined" :rules="rules(newRef.code_marque,'marques','')" :style="[newRef.code_marque?{'color':'green'}:{'color':'red'}]"></v-combobox>
                            </v-col>
                        
                            <v-col  cols="6">
                                <v-combobox density="compact"  label="Thème" :items="itemsThemes" v-model="newRef.code_theme"  variant="outlined" :rules="rules(newRef.code_theme,'thème','')" :style="[newRef.code_theme?{'color':'green'}:{'color':'red'}]"></v-combobox>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col  cols="4">
                                <v-text-field density="compact" label="Prix Public TTC" variant="outlined" v-model="newRef.vte_euro" prefix="€" :rules="rules(newRef.vte_euro,'Prix PVC','^[0-9]*[.,]?[0-9]*$')" :style="[newRef.vte_euro?{'color':'green'}:{'color':'red'}]"></v-text-field>
                            </v-col>
                            
                            <v-col cols="4" >
                                <v-text-field density="compact" label="Prix Achat" variant="outlined"  v-model="newRef.achat_euro"  prefix="€" :rules="rules(newRef.achat_euro,'Prix Achat','^[0-9]*[.,]?[0-9]*$')" :style="[newRef.achat_euro?{'color':'green'}:{'color':'red'}]"></v-text-field>
                            </v-col>
                            <v-col cols="4" >
                                <v-text-field density="compact" label="Prix Négoce" variant="outlined"  v-model="newRef.vte_negoce"  prefix="€" :rules="rules2(newRef.vte_negoce,'Prix Négoce','^[0-9]*[.,]?[0-9]*$')" :style="[newRef.vte_negoce?{'color':'green'}:{'color':'red'}]"></v-text-field>
                            </v-col>
                            
                            
                        </v-row>
                        <v-row dense>
                            <v-col  cols="6">
                                <v-combobox density="compact"  label="Composition" :items="store.state.compositions" v-model="newRef.code_composition" variant="outlined" :rules="rules(newRef.code_composition,'Composition','')" :style="[newRef.code_composition?{'color':'green'}:{'color':'red'}]"></v-combobox>
                            </v-col>
                            
                            <v-col  cols="6"  >
                                <v-text-field density="compact" label="Fournisseur" variant="outlined" v-model="newRef.code_fourn" :rules="rules(newRef.code_fourn,'Fournisseur','^[0-9]{6}$')"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col  cols="4">
                                <v-text-field density="compact" label="Poids" variant="outlined" v-model="newRef.poidsnet" prefix="kg" :rules="rules2(newRef.poidsnet,'Poids','^[0-9]*[.,]?[0-9]*$')"></v-text-field>
                            </v-col>
                            <v-col  cols="4" >
                                <v-text-field density="compact" label="Dimensions" variant="outlined" v-model="newRef.dimension"  placeholder="L*H*P"  :rules="rules2(newRef.dimension,'Dimensions','^[0-9]*[*]*[0-9]*[*]*[0-9]$')"></v-text-field>
                            </v-col>
                             <v-col  cols="4"  >
                                <v-text-field density="compact" label="Volume" variant="outlined" v-model="newRef.volume" prefix="L" :rules="rules2(newRef.volume,'Volume','^[0-9]*[.,]?[0-9]*$')"></v-text-field>
                            </v-col>
                        </v-row>
                        
                        <v-row dense>

                        </v-row>
                    </v-card>
                </v-tabs-window-item>
                <v-tabs-window-item value="eight">
                   <v-card class="scroll-box">
                        <div v-for="classification in classifications.tab" style="margin-top: 1px;">
                            <div  class="input-group input-group-sm mb-3">
                                <button style="width: 70px;" @click="setClassification(classifications,classification)"  class="btn btn-outline-secondary" type="button" id="button-addon1">{{ classification.code  }}</button>
                                <input v-if="classification.fr" disabled v-model="classification.fr"  class="form-control form-control-sm" type="text" >
                                <input v-if="!classification.fr" disabled v-model="classification.libelle"  class="form-control form-control-sm" type="text" >
                            </div>
                        </div>
                   </v-card>
                </v-tabs-window-item>
            </v-tabs-window>
            </v-card-text>
        </v-card>
        <p v-if="ean13Statut" style="color: red;text-align: center;">Vérifiez que tous les articles possèdent des codes EAN13</p>
        <p v-if="chekingArt.statut" style="color: red;text-align: center;">{{ chekingArt.msg }}</p>
        <template v-slot:actions>
            <!-- <v-checkbox style="height:5px;margin-top: 0px;"  label="EAN13"></v-checkbox> -->
            <v-btn class="ms-auto" text="Annuler" @click="dialogAjout = false" style="text-align: left;"></v-btn>
            <v-btn v-if="tab!='art'&&tab!='four'&&tab!='five'&&tab!='sixe'&&tab!='seven'" class="ms-auto" text="Ajouter" @click="addArticle()"></v-btn>
            <v-btn v-if="tab=='art'" class="ms-auto" text="Chercher" @click="getArticle()"></v-btn>
            <v-btn v-if="tab=='five'&&tab!='art'" class="ms-auto" text="Créer" @click="chekingArtToAdd('taille')"></v-btn>
            <v-btn v-if="(tab=='sixe'||tab=='four')&&articleRef.code_rayon!='C'&&tab!='art'" class="ms-auto" text="Créer" @click="chekingArtToAdd('color')"></v-btn>
            <v-btn v-if="(tab=='sixe'||tab=='four')&&tab!='art'&&tab!='seven'" class="ms-auto" text="tailles" @click="gotTotailles()"></v-btn>
            <v-btn v-if="tab=='seven'&&tab!='art'&&!modifRef" class="ms-auto" text="Créer" @click="createReference()"></v-btn>
            <v-btn v-if="tab=='seven'&&tab!='art'&&modifRef" class="ms-auto" text="Valider" @click="validerModifRef()"></v-btn>
        </template>
        <v-card>

        </v-card>
            <p v-if="qteStatut" style="color:red;text-align: center;">Veuillez saisir la qté</p>
            <p v-if="checkingEan13Statut" style="color:red;text-align: center;">{{checkingEan13Statut.msg}}</p>
            <p v-if="refToCreate.statut" style="color:red;text-align: center;">{{ refToCreate.msg }}</p>
        </v-card>
      </v-dialog>
    </div> 
    <div class="text-center pa-4">
      <v-dialog
        v-model="dupplicateDialog"
        width="auto"
      >
      
        <v-card
          max-width="300"
          prepend-icon="mdi-content-duplicate"
          :text="`${tab=='dup1'?'Saisir la réference à duppliquer':'Saisir la nouvelle référence'}`"
          title="Dupplication"
        >
        <v-card-text>
            <v-tabs-window v-model="tab" >
                <v-tabs-window-item value="dup1">
                    <v-card >
                        <div class="input-group input-group-sm mb-3">
                            <input size="5"  v-model="rechercherArticle"  class="form-control form-control-sm" type="text" :style="[rechercherArticleStatut.statut?{'color':'red'}:{}]"> 
                        </div>
                        <div v-if="rechercherArticleStatut.statut" style="text-align: center;color: red;">
                            <p>{{ rechercherArticleStatut.msg }}</p>
                        </div>
                    </v-card> 
                </v-tabs-window-item>
                <v-tabs-window-item value="dup2">
                    <v-card >
                        <div class="input-group input-group-sm mb-3">
                            <input size="5"  v-model="duppliquerArticle"  class="form-control form-control-sm" type="text" :style="[rechercherArticleStatut.statut?{'color':'red'}:{}]"> 
                        </div>
                        <div v-if="duppliquerArticleStatut.statut" style="text-align: center;color: red;">
                            <p>{{ duppliquerArticleStatut.msg }}</p>
                        </div>
                    </v-card> 
                </v-tabs-window-item>
            </v-tabs-window>
            </v-card-text>
          <template v-slot:actions>
            <v-card-actions>
                <v-btn
                    text="Annuler"
                    @click="dupplicateDialog = false"
                    variant="plain"
                    color="red"
                ></v-btn>
                <v-btn v-if="tab=='dup1'"
                    color="green"
                    text="Valider"
                    @click="checkingRefToDupp()"
                    variant="plain"
                ></v-btn>
                <v-btn v-if="tab=='dup2'"
                    color="green"
                    text="valider"
                    @click="dupplicateReference()"
                    variant="plain"
                ></v-btn>
            </v-card-actions>  
          </template>
        </v-card>
      </v-dialog>
    </div>
    <div class="text-center pa-4">
      <v-dialog
        v-model="deleteDialog"
        width="auto"
      >
        <v-card
          max-width="400"
          prepend-icon="$error"
          :text="`${articleToDelete.type=='date'?'Vous voulez vraiment supprimer la date '+articleToDelete.art+' ?':(articleToDelete.type=='color'?'Vous voulez vraiment supprimer la couleur '+articleToDelete.art.couleur+' ?':'Vous voulez vraiment supprimer la référence '+articleToDelete.art.reference_y2+' ?')}`"
          title="Suppression"
        >
          <template v-slot:actions>

            <v-card-actions>
                <v-btn
                    text="Annuler"
                    @click="deleteDialog = false"
                    variant="plain"
                    color="green"
                ></v-btn>
                <v-btn
                    color="red"
                    text="Supprimer"
                    @click="supprimer();deleteDialog = false"
                    variant="plain"
                ></v-btn>
            </v-card-actions>  
          </template>
        </v-card>
      </v-dialog>
    </div>
    <div class="text-center pa-4">
      <v-dialog
        v-model="imageDialog"
        width="600"
      >
        <v-card width="600">
            <v-img
                width="600"
                cover
                :src="srcImage"
            ></v-img>
        </v-card>
      </v-dialog>
    </div>
    <div class="text-center pa-4">
      <v-dialog
        v-model="statDialog"
        width="600"
      >
        <v-card>
            <FrepPieChartDialog :frep="store.state.frep" />
        </v-card>
      </v-dialog>
    </div>
    <div class="text-center pa-4">
      <v-dialog
          v-model="commandeNotExist.exist"
          width="auto"
      >
          <v-card
          max-width="400"
          :prepend-icon="commandeNotExist.new=='rien' ? '$error' : '$success'"
          :text="commandeNotExist.new=='rien'?`La commande numéro ${commandeNotExist.numero} n'existe pas`:(commandeNotExist.new=='new'?`La commande numéro ${commandeNotExist.numero} a été créée`:`La commande numéro ${commandeNotExist.numero} a été importée`)"
          :title="commandeNotExist.new=='rien' ? 'Commande introuvable' : 'Commande'"
          >
          <template v-slot:actions>
              <v-btn
              class="ms-auto"
              text="Ok"
              @click="commandeNotExist.exist = false"
              ></v-btn>
          </template>
          </v-card>
      </v-dialog>
    </div>
    <div class="text-center pa-4">
      <v-dialog
        v-model="repartDialog"
        width="auto"
      >
        <v-card
          max-width="400"
          prepend-icon="mdi-book-edit"
          :text="`${articleRepart.type=='color'?'Modification de la répartition couleur ':'Modification de la répartition de la référence '}`"
          title="Répartition"
        >
            <v-card style="overflow-y: auto;">
                <v-container class="bg-lightblue py-6" style="max-width: 500px;" >
                    <v-card elevation="2" class="pa-4" >
                    <v-card-title class="text-subtitle-1"></v-card-title>
                        <v-row dense>
                            <v-col cols="3" v-for="etab in fields">
                                <v-text-field
                                    :label="etab.code"
                                    v-model="articleRepart.art.repart[etab.code]"
                                    variant="outlined"
                                    density="compact"
                                    hide-details
                                    class="field"
                                />
                            </v-col>
                        </v-row>
                    </v-card>
                </v-container>
            </v-card>
          <template v-slot:actions>

            <v-card-actions >
                <v-btn
                    text="Fermer"
                    @click="repartDialog = false"
                    variant="plain"
                    color="red"
                ></v-btn>
                
                <v-btn 
                    color="success"
                    text="Valider"
                    @click="setRepart();repartDialog = false"
                    variant="plain"
                ></v-btn>
                
            </v-card-actions>  
          </template>
        </v-card>
      </v-dialog>
    </div>
    <v-snackbar v-model="snackbar.visible" :color="snackbar.color" :timeout="snackbar.color==='error' ? 8000 : 3000" location="top">
        {{ snackbar.message }}
        <template #actions>
            <v-btn variant="text" @click="snackbar.visible = false">Fermer</v-btn>
        </template>
    </v-snackbar>
    <!-- <div class="text-center pa-4">
      <v-dialog
          v-model="authentification"
          width="auto"
      >
          <v-card
          max-width="400"
          prepend-icon="$error"
          :text="Veuillez"
          title="Commande pas trouvé"
          >
          <template v-slot:actions>
              <v-btn
              class="ms-auto"
              text="Ok"
              @click="commandeNotExist.exist = false"
              ></v-btn>
          </template>
          </v-card>
      </v-dialog>
    </div> -->
</template>
<script setup>
    import { reactive, onMounted, ref, computed, watch, toRaw } from 'vue'
    import axios from 'axios'
    import store from './store'
    import { aAcces } from './outils/acces'
    import { listeCollections } from './outils/collections'
import FrepPieChart from './components/FrepPieChart.vue'
    import FrepPieChartDialog from './components/FrepPieChartDialog.vue'
    // import countries from 'i18n-iso-countries'
    import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    } from 'chart.js'

    const API = 'https://my.edisac.com/api'
    const GOAPI = 'https://my.edisac.com/goapi'
    const entetes = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${store.state.user.token}` })

    let deleteDialog=ref(false)
    let srcImage=ref()
    let imageDialog=ref(false)
    let commandeNotExist=ref({exist:false,numero:''})
    let statDialog=ref(false)
    let EAN13Choice=ref(false)
    let language=ref('fr')
    let qteDateLivraison=(article)=>{
        let qte=0
        for (const date of store.state.dateLivraisons) qte += nombre(article?.[date]?.qte)
        return qte
    }
    /** "3", 3, "", undefined -> nombre (0 si invalide) : les input type=number peuvent renvoyer des chaînes */
    const nombre = v => { const n = Number(v); return Number.isFinite(n) ? n : 0 }
    /** Échappe la saisie avant de la mettre dans une RegExp ("FPD+150" ou "(" ne font plus planter) */
    const echapperRegex = s => String(s ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

    // ------------------------------------------------------------ Messages ---
    const snackbar = ref({ visible: false, message: '', color: 'success' })
    function notifier(message, color = 'success') {
        snackbar.value = { visible: true, message, color }
    }
    function erreurApi(contexte, error) {
        console.error(`Frep, ${contexte} :`, error?.response?.status, error?.message)
        notifier(error?.response?.status === 401
            ? 'Session expirée, reconnectez-vous'
            : `Erreur : ${contexte}${error?.response?.status ? ` (${error.response.status})` : ''}`, 'error')
    }
    function addDateLivraison (date){
        date=date.replace(/-/g, '')
        let datetab=store.state.dateLivraisons
        if(!datetab.find(el=>el==date)){
            datetab.push(date)
            store.commit('addDateLivraison',datetab)
            for(let th in store.state.frep.articles){
                for(let ref in store.state.frep.articles[th]){
                    for(let cab in store.state.frep.articles[th][ref]){
                        store.state.frep.articles[th][ref][cab]={
                            ...store.state.frep.articles[th][ref][cab],
                            [date]:{qte:0,export:false}
                        }
                    }
                }
            }
        }else{
            //console.log('la date exite déjà');
            
        }      
    }
    function excelDateToYYYYMMDD(excelDate) {
        // Excel commence au 1er janvier 1900
        const startDate = new Date(1900, 0, 1);
        // Excel compte le 29 février 1900 (qui n'a jamais existé), donc on retire 1 jour
        const realDate = new Date(startDate.getTime() + (excelDate - 2) * 86400000);
        const year = realDate.getFullYear();
        const month = String(realDate.getMonth() + 1).padStart(2, '0'); // getMonth() est 0-indexé
        const day = String(realDate.getDate()).padStart(2, '0');

        return `${year}${month}${day}`;
    }
    const lignesTriees = computed(() => {
        // Indexé par thème puis référence : une même référence dans deux thèmes ne s'écrase plus
        const res = {}
        for (const [codeTheme, refsTheme] of Object.entries(store.state.frep.articles || {})) {
            res[codeTheme] = {}
            for (const [codeRef, lignes] of Object.entries(refsTheme || {})) {
                res[codeTheme][codeRef] = Object.values(lignes).sort(comparerCouleurTaille)
            }
        }
        return res
    })
    /** Premier article de chaque thème (en-tête du thème), calculé une fois par rendu */
    const enteteTheme = computed(() => {
        const res = {}
        for (const [codeTheme, refsTheme] of Object.entries(store.state.frep.articles || {})) {
            const premiereRef = Object.values(refsTheme || {})[0]
            res[codeTheme] = (premiereRef && Object.values(premiereRef)[0]) || {}
        }
        return res
    })

    function comparerCouleurTaille(a, b) {
        const c = (a.couleur || '').localeCompare(b.couleur || '', 'fr', { sensitivity: 'base' })
        if (c !== 0) return c

        const ta = parseInt(a.taille, 10)
        const tb = parseInt(b.taille, 10)
        if (!isNaN(ta) && !isNaN(tb)) return ta - tb                     // tailles numériques : 36, 38, 40
        return String(a.taille || '').localeCompare(String(b.taille || '')) // sinon : S, M, L…
    }
    function getdevise(devise){
        switch(devise){
            case 'EUR':
                return '€'
            case 'USD':
                return '$'
            case 'GBP':
                return '£'
            case 'CNY':
                return '¥'
            case 'TND':
                return 'DT'
            default:
            return devise
        }
    }
    let filtreParams=ref({
        etablissement: [] ,
        code_acheteur: null ,
        code_pole: null ,
        code_marque: '731 - ETRIER',
        code_theme:null ,
        code_rayon: null ,
        code_famille: null ,
        code_sousfamille: null ,
        reference:null ,
        collection: null ,
        enStock : null,
        monStock : null
    })
    async function checkingRefToDupp(){
        if(String(rechercherArticle.value || '').trim().length!=12){
            
            rechercherArticleStatut.value.statut=true
            rechercherArticleStatut.value.msg=`La référence n'est pas en bon format`
        }else{
            tab.value='dup2'
        }
    }
    let marque=ref()
    watch(marque,()=>{
        store.commit('addmarque',marque.value)
    })
    function validerModifRef(){
        //console.log(newRef.value);
    }
    let modifRef=ref(false)
    
    async function dupplicateReference(){
        if(String(duppliquerArticle.value || '').trim().length==12){
            for (let theme in store.state.articles[store.state.marque]){
                for(let ref in store.state.articles[store.state.marque][theme]){
                    if(ref==duppliquerArticle.value){
                        duppliquerArticleStatut.value={statut:true,msg:"La nouvelle référence existe déjà!"}
                        return
                    }else if(ref==rechercherArticle.value){
                        for(let cab in store.state.articles[store.state.marque][theme][ref]){
                            store.state.articles[store.state.marque][theme]={
                                ...store.state.articles[store.state.marque][theme],
                                [duppliquerArticle.value]:{
                                    ...store.state.articles[store.state.marque][theme][duppliquerArticle.value],
                                    [newCAB.value]:{
                                        ...store.state.articles[store.state.marque][theme][ref][cab],
                                        "reference_y2":duppliquerArticle.value,
                                        "codebarre":newCAB.value,
                                        "ean13_y2":'',
                                        "imagename":'',
                                        "new":'nouveau'
                                    }
                                }   
                            }
                            articleToAdd.value=Object.assign({
                                ...store.state.articles[store.state.marque][theme][ref][cab],
                                "reference_y2":duppliquerArticle.value,
                                "codebarre":newCAB.value,
                                "ean13_y2":'',
                                "imagename":'',
                                "new":'nouveau'
                            },datesVides())
                            articleToAddTab.value.push(Object.assign({
                                ...store.state.articles[store.state.marque][theme][rechercherArticle.value][cab],
                                "reference_y2":duppliquerArticle.value,
                                "codebarre":newCAB.value,
                                "ean13_y2":'',
                                "imagename":'',
                                "new":'nouveau'
                            },datesVides()))
                            let val=Number(newCAB.value.substring(3))
                            newCAB.value=`CAB${val+1}`
                        }
                        selectArticle(store.state.articles[store.state.marque][theme][duppliquerArticle.value],theme,duppliquerArticle.value)
                        duppliquerArticle.value=''
                        dupplicateDialog.value=false
                        tab.value="one"
                        dialogAjout.value=true
                        rechercher.value='nouveau'
                        duppliquerArticleStatut.value={statut:false}
                        return
                    }
                }
            }
            duppliquerArticleStatut.value={statut:true,msg:"La référence à duppliquer n'existe pas ou n'est pas en bon format!"}
        }else{
            duppliquerArticleStatut.value={statut:true,msg:"La nouvelle référence n'est pas en bon format!"}
        }
    }
    let dupplicateDialog=ref(false)
    const totaux = computed(() => {
        const res = { themes: {}, refs: {} }
        const dates = store.state.dateLivraisons
        const remise = 1 - (store.state.frep.remisePied1 || 0) / 100

        for (const [theme, refsTheme] of Object.entries(store.state.frep.articles || {})) {
            const t = (res.themes[theme] = { qte: 0, totalht: 0, totalhtremise: 0 })
            res.refs[theme] = {}
            for (const [reference, lignes] of Object.entries(refsTheme)) {
            const r = (res.refs[theme][reference] = { qte: 0, totalht: 0, parDate: {} })
            for (const art of Object.values(lignes)) {
                for (const d of dates) {
                const q = Number(art[d]?.qte || 0)
                const ht = q * Number(art.achat_euro || 0)
                r.parDate[d] = (r.parDate[d] || 0) + q
                r.qte += q; r.totalht += ht
                t.qte += q; t.totalht += ht; t.totalhtremise += ht * remise
                }
            }
            }
        }
        return res
    })
    const fields = ref([
        { code: 'MN01', value: '' },
        { code: 'LI02', value: '' },
        { code: 'DK03', value: '' },
        { code: 'FT04', value: '' },
        { code: 'RO06', value: '' },
        { code: 'EN11', value: '' },
        { code: 'HB21', value: '' },
        { code: 'AR09', value: '' },
        { code: 'CO18', value: '' },
        { code: 'BR08', value: '' },
        { code: 'OO10', value: '' },
        { code: 'NP19', value: '' },
        { code: 'GE22', value: '' },
        { code: 'VX05', value: '' },
        { code: 'CA24', value: '' },
        { code: 'PR25', value: '' },
        { code: 'DWEB', value: '' }
    ])
    function repartLigne(repart){
        let ligne=''
        for(let etab in repart){
            if(repart[etab]>0){
                ligne=ligne+`${etab.substring(0,2)}:${repart[etab]},`
            }
            
        }
        return ligne
    }
    let itemsThemes=ref(['FRP-Fripe','PTC-Particulier','LUX-Luxe'])
    let itemsComposition=ref(['03-Cuir','06-Synthétique','44-Textile'])
    let itemsSousFamille=ref(['F1A-sac bandoulière',	'F1B-sac porté épaule',	'F1C-sac porté main',	'F1D-sac banane',	'F1E-sac à dos',	'F1F-sac de cérémomie',	'F1G-sac de soirée',	'F2A-porte-monnaie',	'F2B-portefeuille',	'F2C-porte-chéquier',	'F2D-tout-en-un',	'F2E-porte-clefs',	'F2F-porte-cartes',	'F2G-porte-papiers',	'F2H-étui lunettes',	'F2I-étui cigarettes',	'F2K-étui téléphone',	'F2L-trousse',	'F2M-agenda',	'F2N-étui passeport',	'F3A-gants',	'F3B-parapluie',	'F3C-ceinture',	'F3D-foulard',	'F3E-écharpe',	'F3F-chapeau',	'F3G-porte sac',	'F3H-organiseur de sac',	'F3I-coffret bijoux',	'F3J-coffret cadeau',	'F3K-sac provision à roulettes',	'F3L-sac provision',	'F3M-bijoux',	'F3N-bijoux de sac',	'F3O-bandoulière de sac',	'F3P-bonnet',	'F3Q-étole',	'F3R-masque lavable',	'F3S-Coque téléphone',	'F3T-Casquette',	'F3U-Chaine coque téléphone',	'F3V-Bandoulière coque téléphone',	'F3W-Patch',	'F3X-Adaptateur de telephone'])
    let sousFamilleTabFilter=ref([])
    function filterSousFamille(rayon){
        let regex=new RegExp(`^${rayon}`,'gmi')
        sousFamilleTabFilter.value=sousFamilleTab.value.filter(el=>el.code.match(regex))
    }
    // let frep=ref({
    //     title:{
    //         libelle:'BON DE COMMANDE',
    //         saison:'SPRING - SUMMER 2026',
    //         dateModif:'2025-09-25'
    //     },
    //     fournisseur:{
    //         date:'2025-10-01',
    //         nomClient:'Test',
    //         codeClient:'code_test',
    //         agent:'agent_test',
    //         codeAgent:'code_agent',
    //         libCommande:'testcommande',
    //         etablissement:'NEGO'
    //     },
    //     client:{
    //         enseigne:'enseigne',
    //         raisonSociale:'test',
    //         tvaSiret:'TVA_TEST',
    //         dateLivraison:'2025-10-15',
    //         adresseLiv:'Adresse liv',
    //         adresseFac:'Adresse Fac',
    //         contact:'contact_test',
    //         email:'emailtest',
    //         telephone:'0769',
    //         siteweb:'site',
    //         remarque:'Remarque'
    //     },
    //     fraisPort:20,
    //     remisePied1:10,
    //     remisePied2:0,
    //     articles:{
    //         'ET90':
    //         {
    //             '080-0EMAD013':{
    //                 '1000005926069':
    //                 {
    //                     reference_y2:'080-0EMAD013',
    //                     codebarre:'1000005926069',
    //                     code_couleur:'01',
    //                     couleur:'Noir',
    //                     ean13_y2:'3663779244609',
    //                     code_theme:'ET90',
    //                     theme:'MADRAS',
    //                     marque:'etrier',
    //                     designation:'Porte-cartes',
    //                     code_rayon:'F',
    //                     code_sousfamille:'F1A',
    //                     code_famille:'F1',
    //                     collection:'E25',
    //                     code_composition:'003',
    //                     vte_euro:59,
    //                     achat_euro:25,
    //                     "20251013":{qte:0,export:false},
    //                     qte:0
    //                 }
    //             }
    //         }
    //     },

    //     signature:{exist:false,link:'',file:''}

    // })
    function setRepart(){
        
        if(articleRepart.value.type=='ref'){
            for(let cab in store.state.frep.articles[articleRepart.value.art.code_theme][articleRepart.value.art.reference_y2]){
            store.state.frep.articles[articleRepart.value.art.code_theme][articleRepart.value.art.reference_y2][cab].repart=
            articleRepart.value.art.repart
            }
        }else{
            for(let cab in store.state.frep.articles[articleRepart.value.art.code_theme][articleRepart.value.art.reference_y2]){
            if(store.state.frep.articles[articleRepart.value.art.code_theme][articleRepart.value.art.reference_y2][cab].code_couleur==articleRepart.value.art.code_couleur)
                {
                    store.state.frep.articles[articleRepart.value.art.code_theme][articleRepart.value.art.reference_y2][cab].repart=
                    articleRepart.value.art.repart
                }
            }
        }
        
    }
    let devise=ref('EUR')

    function setPrices(type,art,value){
        if(type=='achat_devise_dim'){
            const euro = enEuro(value)
            if (euro !== null) store.state.frep.articles[art.code_theme][art.reference_y2][art.codebarre].achat_euro = euro
        }
        if(type=='achat_devise'){
            const euro = enEuro(value)
            for(let cab in store.state.frep.articles[art.code_theme][art.reference_y2]){
                store.state.frep.articles[art.code_theme][art.reference_y2][cab].achat_devise=value
                if (euro !== null) store.state.frep.articles[art.code_theme][art.reference_y2][cab].achat_euro = euro
            }
        }
        if(type=='achat_euro'){
            for(let cab in store.state.frep.articles[art.code_theme][art.reference_y2]){
                store.state.frep.articles[art.code_theme][art.reference_y2][cab].achat_euro=value
            }
        }
        if(type=='vte_euro'){
            for(let cab in store.state.frep.articles[art.code_theme][art.reference_y2]){
                store.state.frep.articles[art.code_theme][art.reference_y2][cab].vte_euro=value
            }
        }
        if(type=='remise_ligne'){
            for(let cab in store.state.frep.articles[art.code_theme][art.reference_y2]){
                store.state.frep.articles[art.code_theme][art.reference_y2][cab].remise_ligne=value
            }
        }
        if(type=='prix_promo'){
            for(let cab in store.state.frep.articles[art.code_theme][art.reference_y2]){
                store.state.frep.articles[art.code_theme][art.reference_y2][cab].prix_promo=value
            }
        }
    }
    function setInfoArticles(type,art,value){
        // console.log('setInfoArticles',type,art,value);
        for(let cab in store.state.frep.articles[art.code_theme][art.reference_y2]){
            store.state.frep.articles[art.code_theme][art.reference_y2][cab][type]=value
            if(type=='code_sousfamille' || type=='designation'){
               store.state.frep.articles[art.code_theme][art.reference_y2][cab].designation= getDesignationSousFamille(art,value).desig[language.value].trim()
            //    console.log('setInfoArticles',art,value,getDesignationSousFamille(art,value));
               store.state.frep.articles[art.code_theme][art.reference_y2][cab].designationCompl=getDesignationSousFamille(art,value)
            }
        }
    }
    let itemsmarques=computed(()=>{return store.state.marques})
    let classifications=ref({
        type:'',
        tab:[]
    })
    function capitalize(str) {
        if (!str) return "";
        str = str.trim();
        return str[0].toUpperCase() + str.slice(1);
    }
    function setClassification(type,value){
        setInfoArticles(type.type,type.art,value.code)
        let regex=new RegExp(`^${value.code}`)
        if(type.type=='code_rayon'){
            classifications.value={
                type   : 'code_famille',
                tab    : familleTab.value.filter((el)=>{ return el.code.match(regex)}),
                art    : type.art
            }
        }else if(type.type=='code_famille'){
             classifications.value={
                type   : 'code_sousfamille',
                tab    : sousFamilleTab.value.filter((el)=>{ return el.code.match(regex)}),
                art    : type.art
            }
        }else {
            dialogAjout.value=false
        }
    }
    // Règles Vuetify : pures (n'écrivent plus dans un état partagé pendant le rendu)
    let rules=(value,libelle,reg)=>{
        if (value === null || value === undefined || value === '') return [`Vous devez renseigner le ${libelle}`]
        return new RegExp(reg).test(String(value)) ? [true] : [`Le ${libelle} n'est pas en bon format`]
    }
    let rules2=(value,libelle,reg)=>{
        if (value === null || value === undefined || value === '') return [true]
        return new RegExp(reg).test(String(value)) ? [true] : [`Le ${libelle} n'est pas en bon format`]
    }
    let tabDupplicate=ref('one')
    /** Nouvelle commande : vide les articles et les infos client/fournisseur (garde l'en-tête et l'établissement) */
    function nouvelleCommande(){
        if (Object.keys(store.state.frep.articles || {}).length
            && !window.confirm('Vider la commande en cours pour en commencer une nouvelle ?')) return
        const vider = obj => Object.fromEntries(Object.keys(obj || {}).map(k => [k, '']))
        const ancien = store.state.frep
        store.state.frep = {
            title: { ...ancien.title, dateModif: aujourdhui },
            fournisseur: {
                ...vider(ancien.fournisseur),
                date: aujourdhui,
                type_commande: ancien.fournisseur?.type_commande || 'MEP',
                etablissement: ancien.fournisseur?.etablissement || 'NEGO',
            },
            client: vider(ancien.client),
            fraisPort: 0,
            remisePied1: 0,
            remisePied2: 0,
            articles: {},
            signature: { exist: false, link: '', file: '' },
        }
        notifier('Nouvelle commande prête')
    }
    const state = reactive({
        count: 0,
        option: {
            penColor: "rgb(0, 0, 0)",
            backgroundColor: "rgb(255,255,255)"
            },
            disabled: false
        })
    // Enregistrer les composants de Chart.js nécessaires
    ChartJS.register(Title, Tooltip, Legend, ArcElement)

    // Données du graphique
    
    const chartData = computed(() => ({
        labels: chartData1().tabTheme,
        datasets: [
            {
                label: 'Usage',
                backgroundColor: chartData1().colorTab,
                data: chartData1().tabQte,
            },
        ],
    }))
    let repartDialog=ref(false)
    let articleRepart=ref()
    // Options du graphique
    const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    
    } 
    const d = new Date()
    const aujourdhui = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const signature1 = ref(null)
    let colorFilter=ref()
    let authorized=ref(false)
    let tab=ref()
    let dialogAjout=ref(false)
    const panel = ref([0, 1])
    const readonly = ref(false)
    let rechercherArticle=ref()
    let rechercherArticleStatut=ref({statut:false,msg:''})
    let duppliquerArticleStatut=ref({statut:false,msg:''})
    let duppliquerArticle=ref()
    
    let newColor=ref({code_couleur:'',couleur:''})

    // ------------------------------------------------- Codes couleur ---
    // Marque 969 : code alphanumérique de 1 à 3 caractères (base 36), ex. "0A1".
    // Autres marques : 3 premiers caractères de la référence + numéro sur 3 chiffres, ex. "080001".
    const estMarque969 = () => articleRef.value?.code_marque == '969'
    const FORMAT_969 = /^[0-9A-Z]{1,3}$/i
    const prefixeCouleur = () => String(articleRef.value?.reference_y2 || '').substring(0, 3).toUpperCase()
    const formatCouleurValide = code => estMarque969()
        ? FORMAT_969.test(code)
        : new RegExp(`^${echapperRegex(prefixeCouleur())}\\d{3}$`, 'i').test(code)

    /** Codes couleur déjà pris : couleurs de la marque (goapi) + couleurs sélectionnées ou créées dans ce dialog */
    function codesCouleurPris() {
        return new Set([
            ...couleursTab.value,
            ...colorsToAddTab.value.map(c => c.code_couleur),
            ...colorsToAddTabFilterSelected.value.map(c => c.code_couleur),
        ].filter(Boolean).map(c => String(c).toUpperCase()))
    }

    /** Prochain code couleur libre pour la référence en cours ('' si impossible) */
    function nextColorCode() {
        const pris = codesCouleurPris()
        if (estMarque969()) {
            // Plus grand code existant (pas le dernier saisi), + 1
            let max = -1
            for (const code of pris) if (FORMAT_969.test(code)) max = Math.max(max, parseInt(code, 36))
            if (maxcouleur.value && FORMAT_969.test(maxcouleur.value)) max = Math.max(max, parseInt(maxcouleur.value, 36))
            for (let n = max + 1; n < 36 ** 3; n++) {
                const code = n.toString(36).toUpperCase().padStart(3, '0')
                if (!pris.has(code)) return code
            }
            return ''
        }
        const prefixe = prefixeCouleur()
        if (prefixe.length < 3) return ''
        for (let n = 1; n <= 999; n++) {
            const code = prefixe + String(n).padStart(3, '0')
            if (!pris.has(code)) return code
        }
        return ''
    }

    /** Nouvelle couleur pré-remplie avec le prochain code libre */
    function preparerNouvelleCouleur(libelle = '') {
        newColor.value = {
            code_couleur: nextColorCode(),
            couleur: libelle,
            reference_y2: articleRef.value?.reference_y2,
            codebarre: articleRef.value?.codebarre,
            code_theme: articleRef.value?.code_theme,
        }
    }

    function addNewColor(){
        const code = String(newColor.value.code_couleur || '').trim().toUpperCase()
        const libelle = String(newColor.value.couleur || '').trim()
        if (!code || !libelle) { notifier('Saisissez le code et le libellé de la couleur', 'warning'); return }
        if (!formatCouleurValide(code)) {
            notifier(estMarque969()
                ? `Code ${code} invalide : 1 à 3 lettres ou chiffres attendus`
                : `Code ${code} invalide : ${prefixeCouleur()} suivi de 3 chiffres attendu`, 'warning')
            return
        }
        if (codesCouleurPris().has(code)) {
            const existante = colorsToAddTab.value.find(c => String(c.code_couleur).toUpperCase() === code)
            notifier(existante
                ? `Le code ${code} est déjà la couleur « ${existante.couleur} »${existante.reference_y2 ? ` (réf. ${existante.reference_y2})` : ''} : sélectionnez-la dans la liste des couleurs, ou gardez le code proposé ${nextColorCode()}`
                : `Le code ${code} est déjà utilisé : gardez le code proposé ${nextColorCode()}`, 'warning')
            return
        }

        // isNew : couleur créée ici (la poubelle peut la retirer de la liste de la marque)
        const couleur = { ...newColor.value, code_couleur: code, couleur: libelle, isNew: true }
        colorsToAddTab.value.push(couleur)
        colorsToAddTabFilter.value.push(couleur)
        colorsToAddTabFilterSelected.value.push(couleur)
        preparerNouvelleCouleur()
    }
    function deleteNewColor(color){
        const autre = el => el.code_couleur != color.code_couleur
        colorsToAddTabFilterSelected.value = colorsToAddTabFilterSelected.value.filter(autre)
        // Une couleur existante de la marque reste dans la liste : seule une couleur créée ici en sort.
        // Le filtre de recherche en cours est conservé.
        if (color.isNew) {
            colorsToAddTab.value = colorsToAddTab.value.filter(autre)
            colorsToAddTabFilter.value = colorsToAddTabFilter.value.filter(autre)
        }
        if (!newColor.value.couleur) preparerNouvelleCouleur()
    }
    let colorsTabFilter=ref([])
    function goToColor(){
        preparerNouvelleCouleur(String(rechercher.value || '').trim())
        if (!newColor.value.code_couleur) notifier('Aucun code couleur libre pour cette référence, saisissez-le', 'warning')
        tab.value='sixe'
    }

    // Collections Cegid : 2 années passées → futures, + PER (outils/collections.js)
    let collections=computed(() => listeCollections())
    let articleToAdd=ref()
    function getColorNumber(ref){
        let color=[]
        let taille=[]
        for(let cab in ref){
            if(!color.find((el)=>{return ref[cab].code_couleur==el})){
                color.push(ref[cab].code_couleur)
            }
            if(!taille.find((el)=>{return ref[cab].code_taille==el})){
                taille.push(ref[cab].code_taille)
            }    
        }
        return {color:color.length,taille:taille.length}
    }
    function trierParCouleurEtTaille(tab) {
        return [...(tab || [])].sort((a, b) => {
            // Trier par finded (boolean) - les true d'abord
            if (a.finded !== b.finded) {
                return a.finded ? -1 : 1;
            }

            // Si finded identique, trier par couleur
            const couleurA = String(a.couleur || '').toLowerCase();
            const couleurB = String(b.couleur || '').toLowerCase();
            
            if (couleurA !== couleurB) {
                return couleurA < couleurB ? -1 : 1;
            }

            // Si couleur identique, trier par taille
            const tailleA = isNaN(a.taille) ? a.taille : Number(a.taille);
            const tailleB = isNaN(b.taille) ? b.taille : Number(b.taille);
            
            if (tailleA !== tailleB) {
                return tailleA < tailleB ? -1 : 1;
            }

            return 0;
        });
    }
    function addArticle(){
        if(calculQte().statut){
        for(let art in articleToAddTabFilter.value){
            if(calculQteColor(articleToAddTabFilter.value[art]).statut){
                qteStatut.value=false
                if(!articleToAddTabFilter.value[art].ean13_y2 || articleToAddTabFilter.value[art].ean13_y2=='' || checkingEAN13(articleToAddTabFilter.value[art].ean13_y2).erreur){
                    EAN13Choice.value=true
                    ean13Statut.value=true
                    return
                }else{
                    ean13Statut.value=false
                    if(!checkingEan13(articleToAddTabFilter.value[art]).statut){
                        checkingEan13Statut.value.statut=false
                        if(!store.state.frep.articles[articleToAddTabFilter.value[art].code_theme]){
                            store.state.frep.articles={
                                ...store.state.frep.articles,
                                [articleToAddTabFilter.value[art].code_theme]: store.state.frep.articles[articleToAddTabFilter.value[art].code_theme]=
                                {...store.state.frep.articles[articleToAddTabFilter.value[art].code_theme],
                                    [articleToAddTabFilter.value[art].reference_y2]:{
                                        [articleToAddTabFilter.value[art].codebarre]:articleToAddTabFilter.value[art]
                                    }
                                }
                            }  
                        }else if(!store.state.frep.articles[articleToAddTabFilter.value[art].code_theme][articleToAddTabFilter.value[art].reference_y2]){               
                            store.state.frep.articles[articleToAddTabFilter.value[art].code_theme]=
                            {...store.state.frep.articles[articleToAddTabFilter.value[art].code_theme],
                                [articleToAddTabFilter.value[art].reference_y2]:{
                                    [articleToAddTabFilter.value[art].codebarre]:articleToAddTabFilter.value[art]
                                }
                            }
                        }else if(!store.state.frep.articles[articleToAddTabFilter.value[art].code_theme][articleToAddTabFilter.value[art].reference_y2][articleToAddTabFilter.value[art].codebarre]){             
                            store.state.frep.articles[articleToAddTabFilter.value[art].code_theme][articleToAddTabFilter.value[art].reference_y2]=
                            {...store.state.frep.articles[articleToAddTabFilter.value[art].code_theme][articleToAddTabFilter.value[art].reference_y2],
                                [articleToAddTabFilter.value[art].codebarre]:articleToAddTabFilter.value[art]
                            }
                        }
                        completerDates(articleToAddTabFilter.value[art])
                        ean13Tab.value.push(articleToAddTabFilter.value[art])    
                    }else{
                        return
                    }
                }
                
            }
        }
        ean13Statut.value=false
        dialogAjout.value=false
        rechercher.value=''
        }else{
            
            qteStatut.value=true
        }
      
    }
    let qteStatut=ref(false)
    let ean13Statut=ref(false)
    let articleToAddTab=ref([])
    function etatStock(article){
        if(article.stock){
            if(article.stock.DEPO&&article.stock.DEPO>=30){
                return {icon:"$success",color:"success"}
            }else if(article.stock.DEPO&&article.stock.DEPO>=10){
                return {icon:"$info",color:"primary"}
            }else if(article.stock.DEPO&&article.stock.DEPO>=3){
                return {icon:"$info",color:"warning"}
            }else{
                return {icon:"$error",color:"error"}
            }
            
        }else{
            return {icon:"mdi-delete-forever",color:"error"}
        }
        
    }
    function addQte(article){
        for(let art in articleToAddTabFilter.value){
            if(articleToAddTabFilter.value[art].codebarre==article.codebarre){
                const ligne = articleToAddTabFilter.value[art]
                ligne.qte = 0
                for (const date of store.state.dateLivraisons) {
                    ligne[date] ??= { qte: 0, export: false }
                    ligne[date].qte = nombre(ligne[date].qte) + 1
                    ligne.qte += ligne[date].qte
                }
            }  
        }
    }
    function calculQte(){
        let articleToAddqte=0
        for(let art in articleToAddTabFilter.value){
            for (const date of store.state.dateLivraisons) articleToAddqte += nombre(articleToAddTabFilter.value[art][date]?.qte)
        }
        return {
            qte:articleToAddqte,
            statut:articleToAddqte>0?true:false
        } 
    }
    function calculQteColor(color){
        let articleToAddqte=0
        for (const date of store.state.dateLivraisons) articleToAddqte += nombre(color?.[date]?.qte)
        return {
            qte:articleToAddqte,
            statut:articleToAddqte>0?true:false
        } 
    }
    let checkingEan13Statut=ref({statut:false,msg:''})
    function checkingEan13(color){
        let ean=ean13Tab.value.filter(el=>el.ean13_y2==color.ean13_y2 && el.codebarre!=color.codebarre)        
        if(ean.length>0){
            checkingEan13Statut.value.statut=true
            checkingEan13Statut.value.msg=`le EAN13 ${ean[0].ean13_y2} est déjà attribué à la référence: ${ean[0].reference_y2} couleur: ${ean[0].code_couleur}-${ean[0].couleur}${ean[0].taille?' taille :'+ean[0].taille:''}`
            return checkingEan13Statut.value
        }
        return {statut:false,msg:''} 
    }
    function checkingEAN13(cab){
        let ean=cab
        let ean13=ean.toString().substring(0,12)
        let c=Number(ean13[0])+Number(ean13[2])+Number(ean13[4])+Number(ean13[6])+Number(ean13[8])+Number(ean13[10])
        let b= 3*(Number(ean13[1])+Number(ean13[3])+Number(ean13[5])+Number(ean13[7])+Number(ean13[9])+Number(ean13[11]))
        let cle=(10-(b+c)%10)%10
        return ean13+cle.toString()!=cab&&cab!=''?{erreur:true,color:'red'}: {erreur:false}
    }
    let autoEAN13=ref(100000000000)
    // articleToAddTabFilter
    function generateEAN13(cab){
        let ean=Number(cab)
        let ean13=ean.toString().substring(0,12)
        let c=Number(ean13[0])+Number(ean13[2])+Number(ean13[4])+Number(ean13[6])+Number(ean13[8])+Number(ean13[10])
        let b= 3*(Number(ean13[1])+Number(ean13[3])+Number(ean13[5])+Number(ean13[7])+Number(ean13[9])+Number(ean13[11]))
        let cle=(10-(b+c)%10)%10
        return ean13+cle.toString()
    }
    function ean13Attribution(color){
        if(!color.ean13_y2 || color.ean13_y2==''){
            autoEAN13.value++
            color.ean13_y2=generateEAN13(autoEAN13.value)
        }
    }
    let articleRef=ref()
    let newRef=ref()
    function selectArticle(article,theme,codeArticle){
        // if(article || theme || codeArticle){
            rechercher.value=''
            qteStatut.value=false
            ean13Statut.value=false
            EAN13Choice.value=false
            articleToAddTabFilter.value=[]
            refToCreate.value={msg:'',statut:false}
            rechercherArticleStatut.value={statut:false,msg:''}
            checkingEan13Statut.value={statut:false,msg:''}
            chekingArt.value={statut:false,msg:``}
            taillesToAddTabFilterSelected.value=[]
            colorsToAddTabFilterSelected.value=[]
            
            if(article){
                articleRef.value=article
                if(!article.NEWREF){
                    newRef.value={...toRaw(articleRef.value)}
                }else{
                    // Création de référence : newRef garde la nouvelle référence. Drapeau retiré aussitôt, sinon il reste
                    // sur l'article modèle du store et newRef ne serait plus réinitialisé à sa prochaine sélection.
                    delete article.NEWREF
                }
                let regex=new RegExp(`^${articleRef.value.reference_y2?articleRef.value.reference_y2.substring(0,3):''}`,"i")
                colorsTabFilter.value=couleursTab.value.filter(el=>el.match(regex))
            }
            if(codeArticle && store.state.articles[store.state.marque] && store.state.articles[store.state.marque][theme]){
                articleToAddTab.value=[]
                tab.value="one"
                if(!store.state.articles[store.state.marque][theme][codeArticle]){
                    newRef.value.codebarre=newCAB.value
                    store.state.articles[store.state.marque][theme]={
                        ...store.state.articles[store.state.marque][theme],
                        [codeArticle]:{
                            [newCAB.value]:newRef.value
                        }
                    }
                }
                for(let art in store.state.articles[store.state.marque][theme][codeArticle]){
                    if(!store.state.articles[store.state.marque][theme][codeArticle][art] || store.state.articles[store.state.marque][theme][codeArticle][art].ean13_y2=='' ){
                        EAN13Choice.value=true
                    }
                    if(!store.state.frep.articles[theme]){
                        for(let date in store.state.dateLivraisons){
                            store.state.articles[store.state.marque][theme][codeArticle][art]={
                            ...store.state.articles[store.state.marque][theme][codeArticle][art],[store.state.dateLivraisons[date]]:{qte:0,export:false}
                            }
                            
                        }
                        articleToAddTab.value.push(store.state.articles[store.state.marque][theme][codeArticle][art])
                        
                    }else{
                        if(!store.state.frep.articles[theme][codeArticle]){
                            for(let date in store.state.dateLivraisons){
                                store.state.articles[store.state.marque][theme][codeArticle][art]={
                                ...store.state.articles[store.state.marque][theme][codeArticle][art],[store.state.dateLivraisons[date]]:{qte:0,export:false}
                                }
                            }
                            articleToAddTab.value.push(store.state.articles[store.state.marque][theme][codeArticle][art])
                        }else{
                            if(!store.state.frep.articles[theme][codeArticle][art]){
                                for(let date in store.state.dateLivraisons){
                                    store.state.articles[store.state.marque][theme][codeArticle][art]={
                                    ...store.state.articles[store.state.marque][theme][codeArticle][art],[store.state.dateLivraisons[date]]:{qte:0,export:false}
                                    }
                                }
                                articleToAddTab.value.push(store.state.articles[store.state.marque][theme][codeArticle][art])
                            }  
                        }
                    }        
                }
                // console.log('store3',store.state.articles[store.state.marque][theme][codeArticle]);
                
                articleToAdd.value= store.state.articles[store.state.marque][theme][codeArticle]
                articleToAddTabFilter.value=articleToAddTab.value
                // console.log(articleToAddTabFilter.value);
                
                
            }else{
                if(theme && store.state.articles[store.state.marque] && store.state.articles[store.state.marque][theme]){
                    articleToAddTab.value=[]
                    tab.value="two"
                    articleToAdd.value= store.state.articles[store.state.marque][theme]
                    for(let ref in store.state.articles[store.state.marque][theme]  ){
                        if(!store.state.frep.articles[theme]){
                            articleToAddTab.value.push(store.state.articles[store.state.marque][theme][ref][Object.keys(store.state.articles[store.state.marque][theme][ref])[0]])
                        }else{
                            if(!store.state.frep.articles[theme][ref]){
                            articleToAddTab.value.push(store.state.articles[store.state.marque][theme][ref][Object.keys(store.state.articles[store.state.marque][theme][ref])[0]])  
                            }
                        }
                    }
                    articleToAddTabFilter.value=articleToAddTab.value
                }
                else{              
                    articleToAddTab.value=[]
                    tab.value="three"
                    articleToAdd.value= store.state.articles[store.state.marque]
                    for(let th in store.state.articles[store.state.marque] ){
                        if(!store.state.frep.articles[th]){
                            articleToAddTab.value.push(store.state.articles[store.state.marque][th][Object.keys(store.state.articles[store.state.marque][th])[0]][Object.keys(store.state.articles[store.state.marque][th][Object.keys(store.state.articles[store.state.marque][th])[0]])[0]])
                        }
                    }
                    articleToAddTabFilter.value=articleToAddTab.value
                }
                
            }

        // }
        
    }
    let colorsToAddTab=ref([])
    let colorsToAddTabFilter=ref([])
    let colorsToAddTabFilterSelected=ref([])
    async function addReference() {
        if(rechercher.value){
            tab.value='seven'
            newRef.value.reference_y2=`${newRef.value.reference_y2.substring(0,3)}-${rechercher.value.trim().toString().toUpperCase().padStart(8, '0')}`
            newRef.value.ref_fourn=rechercher.value
        }else{
            tab.value='seven'
            newRef.value.reference_y2=`${newRef.value.reference_y2.substring(0,3)}-`
            newRef.value.ref_fourn=''
        }
    }
    async function addColor(){
        ean13Statut.value=false
        qteStatut.value=false
        let regex = new RegExp(echapperRegex(rechercher.value), "i")
        colorsToAddTabFilterSelected.value=[]
        colorsToAddTabFilter.value=[...colorsToAddTab.value].sort((a,b)=>String(a.code_couleur ?? '').localeCompare(String(b.code_couleur ?? ''),'fr',{numeric:true})).filter(el=>(`${el.code_couleur}${el.couleur}`).match(regex))
        taillesToAddTabFilter.value=[...taillesToAddTab.value].sort(parCodeTaille)
    }
    let taillesToAddTab=ref([])
    let taillesToAddTabFilter=ref([])
    let taillesToAddTabFilterSelected=ref([])
    function getDesignationSousFamille(art,code){
        let designationCompl=store.state.designCompl[art.code_rayon].find(d=>d.code==code)?store.state.designCompl[art.code_rayon].find(d=>d.code==code):{code:'',fr:'',en:'',nl:''}
        if(store.state.sousFamillesObj[art.code_sousfamille]&&designationCompl[language.value].match(/#/)){
            art.designation=designationCompl[language.value].replace(/#/g,store.state.sousFamillesObj[art.code_sousfamille][language.value])
        }else{
            art.designation=
            store.state.sousFamillesObj[art.code_sousfamille]?`${store.state.sousFamillesObj[art.code_sousfamille][language.value]} ${designationCompl[language.value]}`:'' 
        }
        art.designCompl=designationCompl
        return {desig: store.state.sousFamillesObj[art.code_sousfamille], compl: designationCompl}
    }
    function Addtailles(){
        taillesToAddTabFilterSelected.value=[]
        tab.value='five'
        
    }
    function addSelectedColor(color){
        if(colorsToAddTabFilterSelected.value.filter(el=>el.code_couleur==color.code_couleur).length==0){
            colorsToAddTabFilterSelected.value.push(color)
        }
    }
    function addSelectedtaille(taille){
        if(taillesToAddTabFilterSelected.value.filter(el=>el.code_taille==taille.code_taille).length==0){
            taillesToAddTabFilterSelected.value.push(taille)
        }
    }
    let newCAB=ref('CAB1')
         
    function gotTotailles(){
        if(colorsToAddTabFilterSelected.value.length>0){
            tab.value='five'
            chekingArt.value.statut=false
            chekingArt.value.msg=``
        }else{
            chekingArt.value.statut=true
            chekingArt.value.msg=`Veuillez selectionner au moins une couleur`
        }
    }
    let refToCreate=ref({msg:'',statut:false})
    function createReference(){
        for(let ref in store.state.articles[store.state.marque][newRef.value.code_theme]){
            if(newRef.value.reference_y2==ref){
                refToCreate.value.msg=`La référence ${newRef.value.reference_y2} existe déjà`
                refToCreate.value.statut=true
                return
            }
        }
        refToCreate.value={msg:'',statut:false}
        articleRef.value.NEWREF=true
        selectArticle(articleRef.value,newRef.value.code_theme,newRef.value.reference_y2)
        tab.value='four'
    }
    /** { "AAAAMMJJ": {qte:0, export:false}, ... } pour chaque date de livraison.
     *  Nouveaux objets à chaque appel : sinon tous les articles partagent la même quantité. */
    function datesVides() {
        return Object.fromEntries(store.state.dateLivraisons.map(d => [d, { qte: 0, export: false }]))
    }
    /** Ajoute à l'article les dates de livraison qui lui manquent (date ajoutée avant ou après lui) */
    function completerDates(article) {
        if (article) for (const d of store.state.dateLivraisons) article[d] ??= { qte: 0, export: false }
        return article
    }
    let chekingArt=ref({statut:false,msg:''})
    function chekingArtToAdd(type){
        // Référence à laquelle on ajoute les couleurs/tailles : la nouvelle référence (newRef) si on en crée une,
        // sinon la référence choisie (newRef en est alors une copie). Avant, c'était toujours articleRef,
        // c'est-à-dire la référence modèle : ses couleurs étaient signalées « existe déjà ».
        const refCible = newRef.value?.reference_y2 || articleRef.value.reference_y2
        const themeCible = newRef.value?.code_theme || articleRef.value.code_theme
        const artTab = store.state.articles[store.state.marque]?.[themeCible]?.[refCible] || {}
        if(type=='color'){
            if(colorsToAddTabFilterSelected.value.length>0){    
                for(let art in artTab){
                    for (let color in colorsToAddTabFilterSelected.value){
                        //console.log('artTab[art]',artTab[art])
                        if(artTab[art].code_couleur==colorsToAddTabFilterSelected.value[color].code_couleur){
                            chekingArt.value.statut=true
                            chekingArt.value.msg=`la couleur ${colorsToAddTabFilterSelected.value[color].code_couleur}-${colorsToAddTabFilterSelected.value[color].couleur} existe déjà pour la ref ${refCible}`
                            return 
                        }
                    }
                }
            }else{
                chekingArt.value.statut=true
                chekingArt.value.msg=`Veuillez selectionner au moins une couleur`
                return 
            }
        }else if(type=='taille'){
            if(taillesToAddTabFilterSelected.value.length>0){
                for(let art in artTab){
                    for (let color in colorsToAddTabFilterSelected.value){
                        for (let taille in taillesToAddTabFilterSelected.value){
                            if(artTab[art].code_couleur==colorsToAddTabFilterSelected.value[color].code_couleur && artTab[art].code_taille==taillesToAddTabFilterSelected.value[taille].code_taille){
                                chekingArt.value.statut=true
                                chekingArt.value.msg=`la couleur ${colorsToAddTabFilterSelected.value[color].code_couleur}-${colorsToAddTabFilterSelected.value[color].couleur} et la taille ${taillesToAddTabFilterSelected.value[taille].taille} existent déjà pour la ref ${refCible}`
                                return 
                            }
                        }
                        
                    }
                }
            }else{
                chekingArt.value.statut=true
                chekingArt.value.msg=`Veuillez selectionner au moins une taille`
                return
            }
        }
        chekingArt.value={statut:false,msg:''}
        AddEAN13toNewColor ()
        
    }
    
    function AddEAN13toNewColor (){
        articleToAddTab.value=[]
        if(newRef.value.reference_y2!=''){
            articleRef.value=newRef.value
        }
        taillesToAddTabFilterSelected.value=taillesToAddTabFilterSelected.value.length>0?taillesToAddTabFilterSelected.value:[{code_taille:'',taille:''}]
        for (let color in colorsToAddTabFilterSelected.value){
            for(let taille in taillesToAddTabFilterSelected.value){
                if(store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2]){
                    store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2]=
                    {
                        ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2],
                        [newCAB.value]:{
                            ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2][articleRef.value.codebarre],
                            "codebarre":newCAB.value,
                            "code_taille":taillesToAddTabFilterSelected.value[taille].code_taille,
                            "taille":taillesToAddTabFilterSelected.value[taille].taille,
                            "code_couleur":colorsToAddTabFilterSelected.value[color].code_couleur,
                            "couleur":colorsToAddTabFilterSelected.value[color].couleur,
                            "ean13_y2":'',
                            "new":'nouveau'
                        }
                    }
                    articleToAdd.value=Object.assign({
                        ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2][articleRef.value.codebarre],
                        "codebarre":newCAB.value,
                        "code_taille":taillesToAddTabFilterSelected.value[taille].code_taille,
                        "taille":taillesToAddTabFilterSelected.value[taille].taille,
                        "code_couleur":colorsToAddTabFilterSelected.value[color].code_couleur,
                        "couleur":colorsToAddTabFilterSelected.value[color].couleur,
                        "ean13_y2":'',
                        "new":'nouveau'
                    },datesVides())  
                    articleToAddTab.value.push(Object.assign({
                        ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2][articleRef.value.codebarre],
                        "codebarre":newCAB.value,
                        "code_taille":taillesToAddTabFilterSelected.value[taille].code_taille,
                        "taille":taillesToAddTabFilterSelected.value[taille].taille,
                        "code_couleur":colorsToAddTabFilterSelected.value[color].code_couleur,
                        "couleur":colorsToAddTabFilterSelected.value[color].couleur,
                        "ean13_y2":'',
                        "new":'nouveau'
                    },datesVides())
                )

                }else{
                    store.state.articles[store.state.marque][articleRef.value.code_theme]={
                        ...store.state.articles[store.state.marque][articleRef.value.code_theme],
                        [articleRef.value.reference_y2]:{
                            ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2],
                            [newCAB.value]:{
                                ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2][articleRef.value.codebarre],
                                "codebarre":newCAB.value,
                                "code_taille":taillesToAddTabFilterSelected.value[taille].code_taille,
                                "taille":taillesToAddTabFilterSelected.value[taille].taille,
                                "code_couleur":colorsToAddTabFilterSelected.value[color].code_couleur,
                                "couleur":colorsToAddTabFilterSelected.value[color].couleur,
                                "ean13_y2":'',
                                "new":'nouveau'
                            }
                        }   
                    }
                    articleToAdd.value=Object.assign({
                        ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2][articleRef.value.codebarre],
                        "codebarre":newCAB.value,
                        "code_taille":taillesToAddTabFilterSelected.value[taille].code_taille,
                        "taille":taillesToAddTabFilterSelected.value[taille].taille,
                        "code_couleur":colorsToAddTabFilterSelected.value[color].code_couleur,
                        "couleur":colorsToAddTabFilterSelected.value[color].couleur,
                        "ean13_y2":'',
                        "new":'nouveau'
                    },datesVides())
                    articleToAddTab.value.push(Object.assign({
                        ...store.state.articles[store.state.marque][articleRef.value.code_theme][articleRef.value.reference_y2][articleRef.value.codebarre],
                        "codebarre":newCAB.value,
                        "code_taille":taillesToAddTabFilterSelected.value[taille].code_taille,
                        "taille":taillesToAddTabFilterSelected.value[taille].taille,
                        "code_couleur":colorsToAddTabFilterSelected.value[color].code_couleur,
                        "couleur":colorsToAddTabFilterSelected.value[color].couleur,
                        "ean13_y2":'',
                        "new":'nouveau'
                    },datesVides()))
                }
                let val=Number(newCAB.value.substring(3))
                newCAB.value=`CAB${val+1}`
            }
        }
        articleToAddTabFilter.value=articleToAddTab.value
        tab.value="one"
        selectArticle(articleToAdd.value,articleToAdd.value.code_theme,articleToAdd.value.reference_y2)
        rechercher.value='nouveau'
        colorsToAddTabFilterSelected.value=[]
        taillesToAddTabFilterSelected.value=[]
    }

    let articleToDelete=ref()
    function supprimer(){
        if(articleToDelete.value.type=='date'){
            if(store.state.dateLivraisons.length>1){
                store.state.dateLivraisons=store.state.dateLivraisons.filter((el)=> el.toString()!=articleToDelete.value.art)
                store.commit('addDateLivraison',store.state.dateLivraisons)
            }
        }
        else if(articleToDelete.value.type=='color'){
            if(Object.keys(store.state.frep.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2]).length>1){
            delete store.state.frep.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2][articleToDelete.value.art.codebarre];
        }else{
            if(Object.keys(store.state.frep.articles[articleToDelete.value.art.code_theme]).length>1){
                delete store.state.frep.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2];
            }else{ 
                if(Object.keys(store.state.frep.articles).length>1){
                    delete store.state.frep.articles[articleToDelete.value.art.code_theme]
                }
            }
        }
        }else{
            if(Object.keys(store.state.frep.articles[articleToDelete.value.art.code_theme]).length>1){
                delete store.state.frep.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2];
            }else{ 
                if(Object.keys(store.state.frep.articles).length>1){
                    delete store.state.frep.articles[articleToDelete.value.art.code_theme]
                }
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
            totale+=Number(params[el].qte)*params[el].achat_euro
        }
        return totale.toFixed(2)
    }
    function totaleTheme(params,dateToGate) {
        let qte=0
        let totalht=0
        let totalhtremise=0
        for(let el in params){
            for (let el1 in params[el]){
                for(let date in store.state.dateLivraisons) {
                    if(dateToGate){
                        if(dateToGate==store.state.dateLivraisons[date]){
                            if(params[el][el1][store.state.dateLivraisons[date]]){
                                qte+=Number(params[el][el1][store.state.dateLivraisons[date]].qte)
                                totalht+=Number(params[el][el1][store.state.dateLivraisons[date]].qte)*params[el][el1].achat_euro
                            }
                            
                        }
                    }
                    else{
                        if(params[el][el1][store.state.dateLivraisons[date]]){
                            qte+=Number(params[el][el1][store.state.dateLivraisons[date]].qte)
                            totalht+=Number(params[el][el1][store.state.dateLivraisons[date]].qte)*params[el][el1].achat_euro
                            totalhtremise+=(1-store.state.frep.remisePied1/100)*Number(params[el][el1][store.state.dateLivraisons[date]].qte)*params[el][el1].achat_euro
                        }
                   }
                }
            }
        }
        return {qte:qte,totalht:totalht.toFixed(2),totalhtremise:totalhtremise.toFixed(2)}
    }
    const paysOuvert = ref(null)
    const compoOuvert = ref(null)
    const desigComplOuvert = ref(null)
    const ref0 = refs => refs[Object.keys(refs)[0]]
    function totalRef(params,dateToGate) {
        let qte=0
        let totalht=0
        let totalhtremise=0
        // for(let el in params){
            for (let el1 in params){
                for(let date in store.state.dateLivraisons) {
                    if(dateToGate){
                        if(dateToGate==store.state.dateLivraisons[date]){
                            if(params[el1][store.state.dateLivraisons[date]]){
                                qte+=Number(params[el1][store.state.dateLivraisons[date]].qte)
                                totalht+=Number(params[el1][store.state.dateLivraisons[date]].qte)*params[el1].achat_euro
                            }
                            
                        }
                    }
                    else{
                        if(params[el1][store.state.dateLivraisons[date]]){
                        qte+=Number(params[el1][store.state.dateLivraisons[date]].qte)
                        totalht+=Number(params[el1][store.state.dateLivraisons[date]].qte)*params[el1].achat_euro
                        totalhtremise+=(1-store.state.frep.remisePied1/100)*Number(params[el1][store.state.dateLivraisons[date]].qte)*params[el1].achat_euro
                        }
                    }
                }
            }
        // }
        return {qte:Number(qte),totalht:totalht.toFixed(2),totalhtremise:totalhtremise.toFixed(2)}
    }
    function totaleHtCde(params) {
        let totale=0
        for(let el in params){
            for (let el1 in params[el]){
                totale+=Number(params[el][el1].qte)*params[el][el1].achat_euro
            }
        }
        return totale.toFixed(2)
    }
    /** Après envoi : les quantités envoyées sont marquées exportées (champ verrouillé) */
    function updateExportDateQte(){
        for (const refs of Object.values(store.state.frep.articles || {}))
            for (const lignes of Object.values(refs || {}))
                for (const article of Object.values(lignes || {}))
                    for (const date of store.state.dateLivraisons)
                        if (article?.[date] && nombre(article[date].qte) !== 0) article[date].export = true
    }
    /**
     * Réponse de /freparticles : chaque article exporté est marqué created:true (la prochaine validation ne le recrée pas)
     * et son code provisoire CABn est remplacé par le vrai code-barre attribué par l'API (clé et champ codebarre).
     */
    function appliquerExport(exported) {
        let renommes = 0
        for (const { theme, ref, cab, codebarre } of Array.isArray(exported) ? exported : []) {
            const lignes = store.state.frep.articles?.[theme]?.[ref]
            const article = lignes?.[cab]
            if (!article) continue
            article.created = true
            if (codebarre && codebarre !== cab) {
                article.codebarre = codebarre
                lignes[codebarre] = article
                delete lignes[cab]
                renommes++
            }
        }
        return renommes
    }
    function totalCommande(params) {
        let totalht=0
        let qte=0
        for(let el in params){
            for (let el1 in params[el]){
                for(let el2 in params[el][el1]){
                    for(let date in store.state.dateLivraisons){
                        if(params[el][el1][el2][store.state.dateLivraisons[date]]){
                            qte+=Number(params[el][el1][el2][store.state.dateLivraisons[date]].qte)
                            totalht+=Number(params[el][el1][el2][store.state.dateLivraisons[date]].qte)*params[el][el1][el2].achat_euro
                        }
                    }
                }
                
            }
        }
        return {
            totalht:totalht.toFixed(2),
            qte:qte
        }
    }
    function chartData1() {
        const colorPalette = [
            "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF",
            "#FF9F40", "#E7E9ED", "#FF6B6B", "#6BCB77", "#FFD93D",
            "#845EC2", "#D65DB1", "#FF6F91", "#FF9671", "#FFC75F",
            "#F9F871", "#2C73D2", "#0081CF", "#0089BA", "#008E9B",
            "#008F7A", "#B39CD0", "#FFAAA5", "#FCF6BD", "#D0F4DE",
            "#A9DEF9", "#E4C1F9", "#FFCAD4", "#B5EAD7", "#C7CEEA"
        ];  
        let tab=[]
        let colorTab=[]
        let tabQte=[]
        let i=0
        let qte=0
        let params=store.state.frep.articles
        for(let el in params){
            tab.push(params[el][Object.keys(params[el])[0]][Object.keys(params[el][Object.keys(params[el])[0]])[0]].theme)
            
            colorTab.push(colorPalette[i])
            i++
            for (let el1 in params[el]){
                for(let el2 in params[el][el1]){
                    qte=Number(qte)+Number(qteDateLivraison(params[el][el1][el2]))
                } 
            }
            tabQte.push(qte),
            qte=0
        }
        // console.log({tabTheme:tab,colorTab:colorTab,tabQte:tabQte});
        
        return {tabTheme:tab,colorTab:colorTab,tabQte:tabQte}
    }
    const save = (t) => {
        store.state.frep.signature.exist=true
        store.state.frep.signature.link=signature1.value.save(t)      
    }
    let rechercher=ref()
    let articleToAddTabFilter=ref([])
    watch(rechercher,()=>{
        let regex = new RegExp(echapperRegex(rechercher.value), "i")
        if(tab.value=='one'){
            articleToAddTabFilter.value=articleToAddTab.value.filter(el=>(`${el.code_couleur}${el.couleur}${el.codebarre}${el.ean13_y2}${el.new?el.new:''}`).match(regex))
        }else if(tab.value=='four'){
            colorsToAddTabFilter.value=colorsToAddTab.value.filter(el=>(`${el.code_couleur}${el.couleur}`).match(regex))
        }else if(tab.value=='two'){
            articleToAddTabFilter.value=articleToAddTab.value.filter(el=>(`${el.reference_y2}${el.designation}${el.ref_fourn}`).match(regex))
        }else if(tab.value=='three'){
            articleToAddTabFilter.value=articleToAddTab.value.filter(el=>(`${el.code_theme}${el.theme}`).match(regex))
        }  
    })
    let daysRate=ref(new Date().toISOString().slice(0, 10))
    let rates=ref()
    // watch(devise,()=>{
    //     console.log('devise',devise.value);
        
    //     for (let theme in store.state.articles[store.state.marque]){
    //         for(let ref in store.state.articles[store.state.marque][theme]){
    //             for(let cab in store.state.articles[store.state.marque][theme][ref]){
    //                 setPrices('achat_devise_dim',store.state.articles[store.state.marque][theme][ref][cab],store.state.articles[store.state.marque][theme][ref][cab].achat_devise)
    //             }
    //         }
    //     }
    //    //console.log(articleToAddTabFilter.value);
       
    // })
    async function updateRates(){
        // console.log('updateRates', devise.value, daysRate.value,rates.value.CurrentRates.rates[devise.value]);
        // store.state.frep
        await getCurrencyRates()
        if (tauxDevise() === null) {
            notifier(devise.value ? `Taux de change ${devise.value} indisponible : prix en euros non recalculés` : 'Choisissez une devise', 'warning')
            return
        }
        for (let theme in store.state.frep.articles){
            for(let ref in store.state.frep.articles[theme]){
                for(let cab in store.state.frep.articles[theme][ref]){
                    let value=store.state.frep.articles[theme][ref][cab].achat_devise
                    // console.log(value);
                    
                    if(value && value!=0){
                        store.state.frep.articles[theme][ref][cab].achat_euro=(nombre(value)/tauxDevise()).toFixed(2)
                    
                    }
                }
            }
        }
    }
    watch(daysRate,async ()=>{
        
    })
    let articleFinded=ref()
    function getArticle(){
        articleFinded.value=''
        
        // Sans flag g : avec g, match/test gardent lastIndex et donnent des résultats différents d'un appel à l'autre
        const saisie = echapperRegex(String(rechercherArticle.value ?? '').trim())
        if (!saisie) { rechercherArticleStatut.value={statut:true,msg:"Saisissez une référence ou un code-barre"}; return }
        let regexEAN13= new RegExp(`^${saisie}`,'i')
        let regexRef= new RegExp(saisie,'i')
        for (let theme in store.state.articles[store.state.marque]){
            for(let ref in store.state.articles[store.state.marque][theme]){
                // console.log('ref',ref,rechercherArticle.value,ref.match(regexRef));
                if(ref==rechercherArticle.value || ref.match(regexRef)){
                    selectArticle(store.state.articles[store.state.marque][theme][ref][Object.keys(store.state.articles[store.state.marque][theme][ref])[0]],theme,ref)
                    rechercherArticle.value=''
                    rechercherArticleStatut.value={statut:false}
                    return
                }
                for(let cab in store.state.articles[store.state.marque][theme][ref]){
                    if(cab==rechercherArticle.value || cab.match(regexEAN13) || rechercherArticle.value==store.state.articles[store.state.marque][theme][ref][cab].ean13_y2){                    
                        store.state.articles[store.state.marque][theme][ref][cab]={
                            ...store.state.articles[store.state.marque][theme][ref][cab],finded:true
                        }
                        // articleToAdd.value={[cab]:
                        //     {
                        //     ...store.state.articles[store.state.marque][theme][ref][cab],qte:1
                        //     }
                        // }
                        // for(let date in store.state.dateLivraisons){
                        //     articleToAdd.value[cab]={
                        //         ...articleToAdd.value[cab],[store.state.dateLivraisons[date]]:{qte:0,export:false}
                                
                        //     }
                        // }
                        // // console.log(articleToAdd.value);
                        
                        // articleToAddTabFilter.value.push(articleToAdd.value[cab])
                        // addArticle()
                        // dialogAjout.value=false
                        articleFinded.value=rechercherArticle.value
                        selectArticle(store.state.articles[store.state.marque][theme][ref][Object.keys(store.state.articles[store.state.marque][theme][ref])[0]],theme,ref)
                        rechercherArticle.value=''
                        rechercherArticleStatut.value={statut:false}
                        return
                    }
                }
            }
        }
        rechercherArticleStatut.value={statut:true,msg:"L'article n'existe pas!"}
    }
    
    function trierObjetParcouleurEttaille(obj) {
        const entries = Object.entries(obj);
        entries.sort(([, a], [, b]) => {
            // const findedA=a.finded
            // const findedB=a.finded
            // if (findedA < findedB) return -1;
            // if (findedA > findedB) return 1;

            const couleurA = String(a.couleur || '').toLowerCase();
            const couleurB = String(b.couleur || '').toLowerCase();

            if (couleurA < couleurB) return -1;
            if (couleurA > couleurB) return 1;
            const tailleA = parseInt(a.taille, 10);
            const tailleB = parseInt(b.taille, 10);

            return tailleA - tailleB;
        });
        const sortedObj = Object.fromEntries(entries);
        return sortedObj;
    }
    let couleursTab=ref([])
    let ean13Tab=ref([])
   
    function getLibelleFournisseur(element,niv) {
      // Parcours de l'objet imbriqué jusqu'au champ FOURNISSEUR
      const niveau1 = Object.values(element)[0]; // "231"
      const niveau2 = Object.values(niveau1)[0];       // "AA060"
      const niveau3 = Object.values(niveau2)[0];       // "350-2158-424"
      const niveau4 = Object.values(niveau3)[0];
      const niveau5 = Object.values(niveau4)[0];
      if(niv==1){
        return niveau5
      }else{
        return niveau4
      }
        
    }
    async function getCurrencyRates(){
        try {
            const { data } = await axios.get(`${API}/getrates`, {
                headers: entetes(),
                params: { days: daysRate.value.replace(/-/g,'') },
            })
            rates.value = data?.ratesDay ? data : { CurrentRates: data?.CurrentRates, ratesDay: data?.CurrentRates }
        } catch (error) {
            erreurApi('chargement des taux de change', error)
        }
    }
    /** Taux de la devise choisie (null si taux non chargés ou devise vide) */
    function tauxDevise() {
        const taux = Number(rates.value?.ratesDay?.rates?.[devise.value])
        return Number.isFinite(taux) && taux > 0 ? taux : null
    }
    /** Montant en devise -> euros (chaîne à 2 décimales), null si conversion impossible */
    function enEuro(value) {
        const taux = tauxDevise()
        if (taux === null) {
            notifier(devise.value ? `Taux de change ${devise.value} indisponible` : 'Choisissez une devise', 'warning')
            return null
        }
        return (nombre(value) / taux).toFixed(2)
    }
    /** Charge les articles de la marque choisie dans la liste "Marque" */
    function chargerMarque() {
        const code = String(filtreParams.value.code_marque?.code ?? filtreParams.value.code_marque ?? '').split('-')[0].trim()
        if (!code) { notifier('Choisissez une marque', 'warning'); return }
        marque.value = code
        getArticles(code)
    }
    async function getArticles(codeMarque){
        colorsToAddTab.value=[]
        colorsToAddTabFilter.value=[]
        colorsToAddTabFilterSelected.value=[]
        taillesToAddTab.value=[]
        taillesToAddTabFilter.value=[]
        taillesToAddTabFilterSelected.value=[]
        const code = codeMarque || store.state.marque
        if (!code) return
        store.commit('updateWaiting')
        try {
            const { data } = await axios.get(`${GOAPI}/articlesdeep`, { headers: entetes(), params: { marques: `{${code}}` } })
            store.commit('addArticles', data.articles)
            taillesToAddTab.value = data.taillesToAddTab || []
            colorsToAddTab.value = data.colorsToAddTab || []
            taillesToAddTabFilter.value = [...taillesToAddTab.value].sort(parCodeTaille)
            colorsToAddTabFilter.value = [...colorsToAddTab.value].sort((a, b) => String(a.couleur || '').localeCompare(String(b.couleur || ''), 'fr'))
            maxcouleur.value = data.maxcouleur
            couleursTab.value = data.couleursTab || []
            ean13Tab.value = data.ean13Tab || []
            if (store.state.frep.articles && Object.keys(store.state.frep.articles).length < 2 && data.articles && Object.keys(data.articles).length) {
                store.commit('addSingleArticlesFrep', Object.assign({ ...getLibelleFournisseur(data.articles, 2) }, datesVides()))
            }
        } catch (error) {
            erreurApi('chargement des articles de la marque', error)
        } finally {
            store.commit('updateWaiting')
        }
    }
    /** Tri des tailles : numérique si possible ("36" < "100"), sinon alphabétique */
    const parCodeTaille = (a, b) => String(a.code_taille ?? '').localeCompare(String(b.code_taille ?? ''), 'fr', { numeric: true })
    let maxcouleur=ref()
    async  function sendImages(){
        if (!store.state.frep.signature?.exist) return
        try {
            const { data } = await axios.post(`${API}/upload`, {
                reception: Math.round(Date.now() / 1000),
                signature: store.state.frep.signature.link,
            }, { headers: entetes(), maxBodyLength: Infinity })
            store.state.frep.signature.file = data.signature
        } catch (error) {
            erreurApi('envoi de la signature', error)
        }
    }
    let numneg=ref()
    async function getCommandeNegoce (numnegtoget){
        store.commit('updateWaiting')
        try {
            const { data } = await axios.get(`${API}/frep`, { headers: entetes(), params: { numero: numnegtoget } })
            if (data.exist) {
                store.state.frep = data
                commandeNotExist.value = { exist: true, numero: numnegtoget, new: 'old' }
            } else {
                commandeNotExist.value = { exist: true, numero: numnegtoget, new: 'rien' }
            }
        } catch (error) {
            erreurApi('chargement de la commande', error)
        } finally {
            store.commit('updateWaiting')
        }
    }
    let rayonTab=ref([])
    let familleTab=ref([])
    let sousFamilleTab=ref([])
    async function getClassification (){
        try {
            const { data } = await axios.get(`${API}/classificationfripe`, { headers: entetes() })
            rayonTab.value = data.rayon || []
            familleTab.value = data.famille || []
            sousFamilleTab.value = data.sousFamille || []
        } catch (error) {
            erreurApi('chargement des classifications', error)
        }
    }
    let envoiEnCours = ref(false)
    async function sendCommandeFrep(){
        if (envoiEnCours.value) return
        if (!Object.keys(store.state.frep.articles || {}).length) { notifier('La commande est vide', 'warning'); return }
        envoiEnCours.value = true
        try {
            await sendImages()
            for (const refs of Object.values(store.state.frep.articles))
                for (const lignes of Object.values(refs || {}))
                    for (const article of Object.values(lignes || {})) completerDates(article)
            const { data } = await axios.post(`${API}/freparticles`,
                { ...store.state.frep, dateLivraisons: store.state.dateLivraisons },
                { headers: entetes(), maxBodyLength: Infinity })
            const renommes = appliquerExport(data?.exported)
            updateExportDateQte()
            notifier(renommes ? `Commande envoyée, ${renommes} code(s)-barre(s) attribué(s)` : 'Commande envoyée')
        } catch (error) {
            erreurApi("envoi de la commande, rien n'a été marqué comme exporté", error)
        } finally {
            envoiEnCours.value = false
        }
    }
    function getarticlefrep(){
        // store.state.frep.articles=store.state.frep
        // console.log('frep',store.state.frep.articles);
    }
    const typePromoPBG = ref({
        'color': 'blue',
        'cursor': 'pointer'
    })
    
    onMounted(()=>{
        // getarticlefrep()
        // store.state.frep.articles=store.state.frep
        // console.log('frep',store.state.frep);
        
        getArticles()
        getClassification ()
        getCurrencyRates()
    })
    
</script>
<style scoped>
.bloc-ref {
  content-visibility: auto;
  contain-intrinsic-size: auto 250px; /* hauteur approximative d'une référence */
}
.chart-container {
  width: 600px;    /* Largeur souhaitée */
  height: 100px;   /* Hauteur souhaitée */
  position: relative;
}

.scroll-box {
  height: 300px;
  overflow-y: auto;
  border: 1px solid #ccc;
  padding: 16px;
}
.iconAdd{
cursor: pointer;
}
.iconAdd:hover{
background-color: orange;
}
.iconAddRef{
cursor: pointer;
}
.iconAddRef:hover{
background-color: orange;
}
.iconaddColor{
cursor: pointer;
}
.iconaddColor:hover{
background-color: orange;
}
.entete.sticky {
  position: sticky;
  top: 0;
  z-index: 2;
  background-color: white;
  
}
.btn-new {
    position: relative;
    display: inline-block;
    padding: 12px 24px;
    width: 250px;
    text-decoration: none;
    border-radius: 4px;
    font-family: Arial, sans-serif;
    font-weight: bold;
    overflow: hidden;
}

.btn-new::before {
    content: "new";
    position: absolute;
    top: 0px;
    right: -25px;
    background-color: #ff4757;
    color: white;
    padding: 3px 25px;
    font-size: 9px;
    font-weight: bold;
    transform: rotate(45deg);
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
.btn-find {
    position: relative;
    display: inline-block;
    padding: 12px 24px;
    width: 250px;
    text-decoration: none;
    border-radius: 4px;
    font-family: Arial, sans-serif;
    font-weight: bold;
    overflow: hidden;
}

.btn-find::before {
    content: "trouvé";
    position: absolute;
    top: 3px;
    right: -25px;
    background-color: green;
    color: white;
    padding: 3px 25px;
    font-size: 9px;
    font-weight: bold;
    transform: rotate(45deg);
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
</style>