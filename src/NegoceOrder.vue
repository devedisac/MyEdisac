<template>
    
  <div class="container" width="400" v-if="['A','D','N'].find(el=>el==store.state.user.groupe)">
    <!-- <v-card> -->
        <h4 style="text-align: center;">{{negoce.title.libelle}}</h4>
        <h4 style="text-align: center;">{{ negoce.title.saison }}</h4>
        <h6 style="text-align: center;">{{ negoce.title.dateModif }}</h6>
        <div  class="input-group input-group-sm mb-3">
            <button style="width: 150px;" @click="getCommandeNegoce(numneg)" class="btn btn-outline-secondary" type="button" id="button-addon1">getCommandeNegoce</button>
            <!-- <span @click="tab='one';selectArticle(theme.code)" class="input-group-text" id="inputGroup-sizing-sm">{{ theme.code }}</span> -->
            <input v-model="numneg"  class="form-control form-control-sm" type="text" >
        </div>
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
        <v-expansion-panel>
        <v-expansion-panel-title >ENTETE</v-expansion-panel-title>
        <v-expansion-panel-text>
            <table border="1" cellspacing="0" cellpadding="5">
                <tbody>
                    <tr >
                        <td style="border: 1;" width="300"><img src="https://www.edisac.com/images/article_la/adint.png" alt=""></td>
                        <td style="border: 1;" width="600" >
                            <h6>AD INTERNATIONAL</h6>
                            <p>Parc d'activité de la verte rue  52 Allée des Prêles</p>
                            <p>59270 Bailleul - FRANCE</p><p>TVA : FR-14-419-363-916</p>
                            <p>Tel : +33 (0)3 28 42 56 94</p>
                        </td>
                        <td style="border: 1;" width="300">
                            <div><h6>Distributeur de la marque</h6>
                                </div>   
                            <div><img src="https://www.edisac.com/images/article_la/etrier_negoce.png" alt="" width="300"></div> 
                        </td>
                    </tr>
                    
                </tbody>
            </table>  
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
                    <tr >
                        <th >TYPE COMMANDE :</th>
                        <td >
                            <!-- <input type="text" :disabled="authorized" v-model="negoce.fournisseur.type"> -->
                            <select id="type" name="type" v-model="negoce.fournisseur.type">
                                <option value="">-- Sélectionnez --</option>
                                <option value="MEP">Mise en place</option>
                                <option value="REA">Réassort</option>
                            </select>
                        
                        
                        </td>
                        <th >ETABLISSEMENT :</th>
                        <td><input type="text" :disabled="authorized"v-model="negoce.fournisseur.etablissement"></td>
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
                        <th >CONSIGNES / REmarqueS :</th>
                        <td colspan="3"><input type="text" size="6" :disabled="authorized" v-model="negoce.fournisseur.remarque"></td>
                    </tr>
                </tbody>
            </table>
        </v-expansion-panel-text>
      </v-expansion-panel>

      <v-expansion-panel>
        <v-expansion-panel-title>Articles</v-expansion-panel-title>
        <v-expansion-panel-text >
        <div   style="overflow-y: auto;max-height: 900px;;min-height: 300px;">
            <div style="position: sticky;top: 0;z-index: 2">
                <table  style="border: 0.1em  solid">
                    <thead >
                        <tr >   
                            <th width="100" style="border: 0.1em  solid">theme</th> 
                            <th width="100" style="border: 0.1em  solid;">Réf.</th>
                            <th width="100" style="border: 0.1em  solid;">Dés.</th>
                            <th width="100" style="border: 0.1em  solid;">couleur</th>
                            <th width="100" style="border: 0.1em  solid;">taille</th>
                            <th width="100" style="border: 0.1em  solid;" @click="rechercherArticleStatut={statut:false,msg:''};rechercherArticle='';dialogaAjout=true;tab='art'" class="iconAdd"><v-icon class="iconAdd" icon="mdi-store-search" ></v-icon></th>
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
        
           <div  v-for="theme in negoce.articles"><span><v-icon class="iconAdd" icon="mdi-plus" @click="dialogaAjout=true;selectArticle()"></v-icon></span>
            {{theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].theme}}
            
                <div  v-for="refs in theme" >
                    <table  >
                        <tbody style="border: 0.1em  solid;">
                            <tr >
                                <th width="100" rowspan="30" valign="top">
                                    <img style="border: 1px solid grey;padding: 1px;" @click="imageDialog=true;srcImage=`https://www.edisac.com/images/article_la/${refs[Object.keys(refs)[0]].imagename}`" v-if="refs[Object.keys(refs)[0]].imagename" :src="`https://www.edisac.com/images/article_la/${refs[Object.keys(refs)[0]].imagename}`"  width="100px" height="70px">
                                </th>
                                <th width="100" :disabled="authorized"><v-icon @click="dialogaAjout=true;selectArticle(refs[Object.keys(refs)[0]].code_theme)" v-if="refs[Object.keys(refs)[0]].reference_y2==theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].reference_y2" class="iconAdd" icon="mdi-plus" ></v-icon><span @dblclick="deleteDialog=true;articleToDelete={type:'ref',art:refs[Object.keys(refs)[0]]}">{{ refs[Object.keys(refs)[0]].reference_y2 }}</span></th>
                                <th width="100" >{{ refs[Object.keys(refs)[0]].designation }}</th>
                                <th width="100" :disabled="authorized" class="iconAdd"><v-icon class="iconAdd" icon="mdi-plus" @click="dialogaAjout=true;selectArticle(refs[Object.keys(refs)[0]].code_theme,refs[Object.keys(refs)[0]].reference_y2)"></v-icon></th>
                                <th colspan="8" ></th>
                                 
                            </tr>
                            
                            <tr v-for="article in refs">
                                <!-- <td width="100" ></td> -->
                                <td width="100" ></td>
                                <td width="100" ></td>
                                <td width="100"  ><span @dblclick="deleteDialog=true;articleToDelete={type:'color',art:article}">{{`${article.code_couleur}-${article.couleur}`}}</span></td>
                                <td width="100"  >{{article.taille}}</td>
                                <td width="100" ></td>
                                <td width="100" ><v-icon :icon="etatStock(article).icon" size="small" :color="etatStock(article).color"></v-icon></td>
                                <td width="100" ></td>
                                <td width="100" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 90%;" type="number" v-model="article.qte"></td>
                                <td width="100" style="border: 0.1em  solid;"><input :disabled="authorized" min="0" size="6" style="width: 70%;" type="number" v-model="article.vte_negoce"><span >€</span></td>
                                <td width="100" style="border: 0.1em  solid;"><input :disabled="authorized" min="0" size="6" style="width: 70%;" type="number" v-model="article.vte_euro"><span >€</span></td>
                                <td width="100" style="border: 0.1em  solid;"><input min="0" size="6" style="width: 70%;" type="number" :value="(article.vte_negoce*article.qte).toFixed(2)" disabled><span > €</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            <div>
                <table>
                    <tbody style="border: 0.1em  solid;">
                        <tr>
                            <td width="700"></td>
                            <th width="100" style="text-align: right; ">Sous Totale</th>
                            <th width="100">{{totaleQteCde(theme)}}</th>
                            <th width="200"></th>
                            <th width="100" ><input size="6" type="text" style="width: 70px;" disabled :value="totaleHtCde(theme)"><span >€</span></th>
                        </tr>
                    </tbody>
                </table>
            </div>  
           </div>
           <!-- <div>
                <table  cellspacing="0" cellpadding="10">
                    <tbody style="border: 0.1em  solid;">
                        <tr>
                            <td colspan="12" height="20">  </td> 
                        </tr>
                        <tr >   
                            <td width="100"></td> 
                            <td width="100"></td>
                            <td width="100"></td>
                            <td width="200" colspan="3" style="border: 0.1em  solid;">Conditions de commande</td>
                            <td width="100"></td>
                            <th width="100">TOTAL QUANTITES :</th>
                            <th width="100">{{ totaleHtCde2(negoce.articles).qte}}</th>
                            <th width="200" style="text-align: right; ">TOTAL CDE HT :</th>
                            <th width="100"><input min="0" disabled size="6" style="width: 70px;" type="number" :value="totaleHtCde2(negoce.articles).totale"><span >   €</span></th>
                        </tr>
                        <tr >   
                            <td width="100"></td> 
                            <td width="100"></td>
                            <td width="100"></td>
                            <td width="100" colspan="2" style="border: 0.1em  solid;">Minimum de commande mise en place</td>
                            <td width="100" style="border: 0.1em  solid;">1000 € HT</td>
                            <td width="100"></td>
                            <th width="100"></th>
                            <th width="100"></th>
                            <th width="200" style="text-align: right; ">FRAIS DE PORT:</th>
                            <th width="100" ><input min="0"  size="6" style="width: 70px;" type="number" v-model="negoce.fraisPort">€</th>
                        </tr>
                        <tr >   
                            <td width="100" ></td> 
                            <td width="100" ></td>
                            <td width="100" ></td>
                            <td width="200" colspan="2" style="border: 0.1em  solid;">Minimum réassort</td>
                            <td width="100" style="border: 0.1em  solid;">250 € HT</td>
                            <td width="100" ></td>
                            <th width="100" ></th>
                            <th width="100" ></th>
                            <th width="200" style="text-align: right; ">TOTAL CDE HT :</th>
                            <th width="100" ><input min="0" disabled size="6" style="width: 70px;" type="number" :value="Number(totaleHtCde2(negoce.articles).totale)+negoce.fraisPort"><span >   €</span></th>
                        </tr>
                        
                    </tbody>
                </table>
            </div> -->
            <!-- </div> -->
             </div>
            <div>
                <v-card class="transparent-component">
                            <div class="card p-3 shadow-sm" >
                            <div class="row">
                            <div class="col-12 col-md-8 mb-4" >
                                <div class="chart-container border rounded p-3 bg-light" @click="dataChart=chartData(marque);statDialog=true">
                                    <Pie   :data="chartData" :options="chartOptions" />
                                </div>
                            </div>
                            <div class="col-12 col-md-" >
                                <table class="table table-sm align-middle">
                                <tbody>
                                    <tr class="table-active">
                                    <td><strong>Total Quantités:</strong></td>
                                    <td class="text-end" >
                                        <input 
                                            disabled
                                            type="number"
                                            class="form-control form-control-sm fs-6 w-75 text-end"
                                            v-model.number="totaleHtCde2(negoce.articles).qte"
                                        />
                                    </td>
                                    </tr>
                                    <tr>
                                    <td><strong>Total CDE HT:</strong></td>
                                    <td class="text-end">
                                        <div class="input-group input-group-sm w-75">
                                        <input
                                            type="number"
                                            class="form-control fs-6 text-end"
                                            v-model.number="totaleHtCde2(negoce.articles).totalht"
                                        />
                                        <span class="input-group-text">€</span>
                                        </div>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td><strong>Frais de Port:</strong></td>
                                    <td class="text-end">
                                        <div class="input-group input-group-sm w-75">
                                        <input
                                            type="number"
                                            class="form-control fs-6 text-end"
                                            placeholder="0"
                                        />
                                        <!-- @change="updateFraisPortRemise(fabricant, $event, 'frais_port')" -->
                                        <span class="input-group-text">€</span>
                                        </div>
                                    </td>
                                    </tr>

                                    <tr>
                                    <td><strong>Remise Pied 1:</strong></td>
                                    <td class="text-end">
                                        <div class="input-group input-group-sm w-75">
                                        <input 
                                            type="number"
                                            class="form-control fs-6 text-end"
                                            placeholder="0"
                                        />
                                        <!-- @change="updateFraisPortRemise(fabricant, $event, 'remise_pied')" -->
                                        <span class="input-group-text">%</span>
                                        </div>
                                    </td>
                                    </tr>

                                    <tr class="table-active">
                                    <td><strong>Total Final:</strong></td>
                                    <td class="text-end">
                                        <div class="input-group input-group-sm w-75">
                                        <input
                                            disabled
                                            type="number"
                                            class="form-control fs-6 text-end"
                                            
                                        />
                                        <!-- v-model.number="totalCommande(fabricant).totalhtremise" -->
                                        <span class="input-group-text">€</span>
                                        </div>
                                    </td>
                                    </tr>
                                </tbody>
                                </table>
                            </div>
                            </div>
                        </div>
                    </v-card>
                <table  cellspacing="0" cellpadding="10">
                    <tbody style="border: 0.1em  solid;">
                        <tr>
                            <td width="600" rowspan="5" colspan="6" style="border: 0.1em  solid;" class="chart-container">
                                <Pie   :data="chartData" :options="chartOptions" />
                            </td>
                            <td colspan="7" height="20">  </td> 
                        </tr>
                        <tr >   
                            <!-- <td width="100"></td>  -->
                            <!-- <td width="100"></td> -->
                            <!-- <td width="100"></td> -->
                            <!-- <td width="600" rowspan="5" colspan="6" style="border: 0.1em  solid;">Conditions de commande</td> -->
                            <td width="400"></td>
                            <th width="100">TOTAL QUANTITES :</th>
                            <th width="100">{{ totaleHtCde2(negoce.articles).qte}}</th>
                            <th width="200" style="text-align: right; ">TOTAL CDE HT :</th>
                            <th width="100">
                                <div class="input-group input-group-sm w-75">
                                    <input
                                        type="number"
                                        class="form-control fs-6 text-end"
                                        placeholder="0"
                                        :value="totaleHtCde2(negoce.articles).totale"
                                    />
                                    <!-- @change="updateFraisPortRemise(fabricant, $event, 'frais_port')" -->
                                    <span class="input-group-text">€</span>
                                </div>
                                <!-- <input min="0" disabled size="6" style="width: 70px;" type="number" :value="totaleHtCde2(negoce.articles).totale"><span >   €</span> -->
                            </th>
                        </tr>
                        <tr >   
                            <!-- <td width="500" colspan="6" style="border: 0.1em  solid;">Conditions de commande</td> -->
                            <td width="100"></td>
                            <th width="100"></th>
                            <th width="100"></th>
                            <th width="200" style="text-align: right; ">FRAIS DE PORT:</th>
                            <th width="100" >
                                <!-- <input min="0"  size="6" style="width: 70px;" type="number" v-model="negoce.fraisPort">€ -->
                                <div class="currency-input-container">
                                <input type="text" 
                                        id="currency-input" 
                                        name="amount" 
                                        placeholder="0,00"
                                        inputmode="decimal"
                                        class="modern-currency-input"
                                        v-model="negoce.fraisPort"
                                        data-currency="EUR">
                                <span class="currency-symbol">€</span>
                                </div>
                            </th>
                        </tr>
                        <tr >   
                            <!-- <td width="600"  colspan="6" style="border: 0.1em  solid;">Conditions de commande</td> -->
                            <td width="100"></td>
                            <th width="100" ></th>
                            <th width="100" ></th>
                            <th width="200" style="text-align: right; ">TOTAL CDE HT :</th>
                            <th width="100" ><input min="0" disabled size="6" style="width: 70px;" type="number" :value="Number(totaleHtCde2(negoce.articles).totale)+negoce.fraisPort"><span >   €</span></th>
                        </tr>
                        
                    </tbody>
                </table>
            </div>
            <div>
                <table  cellspacing="0" cellpadding="10">
                    <tbody >
                        <tr>
                            <td width="600" style="text-align: center ;border: 0.1em  solid;">CONDITIONS COMMERCIALES NEGOCE - 2026 France métropolitaine (hors Corse) et Belgique</td>
                            <td width="100"></td>
                            <td width="500"  >Je reconnais avoir reçu et pris connaissance des CONDITIONS GENERALES DE VENTE</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div>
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
                                <div style="border: 0.1em  solid;" v-if="negoce.signature.exist" >
                                    <v-card v-if="negoce.signature.exist"  >
                                        <img :src="negoce.signature.link" ></img>
                                    </v-card>
                                </div>
                                <Vue3Signature  v-if="!negoce.signature.exist" style="border: 0.1em  solid;"  ref="signature1" :sigOption="state.option" :w="'500px'" :h="'100px'">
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
            </div>
            <div>
                <table  cellspacing="0" cellpadding="10">
                    <tbody >
                        <tr>
                            <td width="600"></td>
                            <td width="100"></td>
                            <td width="500" >
                                <v-bottom-sheet inset>
                                    <template v-slot:activator="{ props: activatorProps }">
                                        <v-btn v-if="!negoce.signature.exist"  v-bind="activatorProps" @click="save('./image.jpeg')" text="Signer"></v-btn>
                                    </template>
                                    <v-card
                                        title="Signature"
                                        text="Votre signature a été pris en compte!"
                                    ></v-card>
                                </v-bottom-sheet>
                            </td>
                        </tr>
                         
                    </tbody>
                </table>
            </div>
        
        <div style="text-align: center;">
             <v-row >
                <v-col cols="12"  md="1">
                    <v-btn @click="sendCommandeNegoce()" color="sucess"> Valider</v-btn>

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
  <div v-if="!authorized" class="text-center" >
      <v-dialog  v-model="dialogaAjout" width="auto" >
        <v-card  prepend-icon="mdi-plus" 
        :text="tab=='art'?`Veulliez saisir l'article à ajouter`:(tab=='three'?`Veulliez choisir le thème à ajouter`:(tab=='two'?`Veulliez choisir la référence à ajouter`:`Veuillez saisir la qté de chaque couleur`))"
        title="Ajout Articles"
        >
        <v-card >
            
            <v-card-text >
            
            <div v-if="tab=='art'" class="input-group input-group-sm mb-3">
                <input size="5"  v-model="rechercherArticle"  class="form-control form-control-sm" type="text" :style="[rechercherArticleStatut.statut?{'color':'red'}:{}]"> 
            </div>
            <div v-if="tab!='art'" class="input-group input-group-sm mb-3" height="10px">
                <input size="5"  v-model="rechercher"  class="form-control form-control-sm" type="text" >
                <div v-if="tab=='one'">
                    <input v-model="EAN13Choice" style="margin: 0.4rem;" type="checkbox" id="scales" name="scales" checked />
                    <label style="font:1rem Fira Sans,sans-serif;" for="scales">ean13</label>
                </div>
            </div>
            
            <div v-if="rechercherArticleStatut.statut" style="text-align: center;color: red;">
                <p>{{ rechercherArticleStatut.msg }}</p>
            </div>
            
            
            <v-tabs-window v-model="tab" >
                <v-tabs-window-item value="one">
                    <v-card class="scroll-box">  
                        <!-- <div>
                            <v-checkbox   label="EAN13"></v-checkbox>
                            
                        </div> -->
                        <!-- <div class="input-group-prepend"> -->
                            
                        <!-- </div> -->
                        <!-- <div>
                            <input v-model="EAN13Choice" type="checkbox" id="scales" name="scales" checked />
                            <label for="scales">EAN13</label>
                        </div> -->
                        <table height="auto">
                            <tbody>
                                <tr v-for="color in articleToAddTabFilter" >
                                    <td  >
                                        
                                        <div class="input-group input-group-sm mb-3">
                                            <button style="width: 150px;" @click="color.qte++" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ `${color.taille?color.code_couleur+"-"+color.couleur+"-"+color.taille:color.code_couleur+"-"+color.couleur}` }}</button>
                                            <!-- <span @click="color.qte++" class="input-group-text" id="inputGroup-sizing-sm">{{ `${color.taille?color.couleur+"-"+color.taille:color.couleur}` }}</span> -->
                                            <!-- <span style="width: 200px;" @click="color.qte++" class="input-group-text" >{{ color.ean13_y2 }}</span> -->
                                             <input  v-if="EAN13Choice" :style="[gererateEAN13(color.ean13_y2).erreur?{'color':'red','width': '120px'}:{'color':'green','width': '120px'}]" v-model="color.ean13_y2"  class="form-control form-control-sm" type="text" ></input>
                                            <input  style="width: 70px;" v-model="color.qte"  min="0" class="form-control form-control-sm" type="number" ></input>
                                            <span ><v-icon style="margin-top: 8px;margin-left: 8px;" :icon="etatStock(color).icon" size="small" :color="etatStock(color).color"></v-icon></span>
                                            
                                        </div>
                                        <!-- <div style="" > -->
                                            <p  v-if="EAN13Choice&&gererateEAN13(color.ean13_y2).erreur" style="color:red;height: 2px;text-align: center;">Vérifiez le code ean13</p>  
                                        <!-- </div> -->
                                             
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
                                <td  width="300" >
                                    
                                    <div class="input-group input-group-sm mb-3">
                                        <button style="width: 150px;" @click="tab='one';selectArticle(ref.theme,ref.code )" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ ref.code  }}</button>
                                        <!-- <span @click="tab='one';selectArticle(ref.theme,ref.code )" class="input-group-text" id="inputGroup-sizing-sm">{{ ref.code  }}</span> -->
                                        <input disabled v-model="ref.libelle"  class="form-control form-control-sm" type="text" >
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
                                <button style="width: 150px;" @click="tab='one';selectArticle(theme.code)" class="btn btn-outline-secondary" type="button" id="button-addon1">{{ theme.code  }}</button>
                                <!-- <span @click="tab='one';selectArticle(theme.code)" class="input-group-text" id="inputGroup-sizing-sm">{{ theme.code }}</span> -->
                                <input disabled="true" v-model="theme.libelle"  class="form-control form-control-sm" type="text" >
                            </div>
                        </div>
                    </v-card>
                </v-tabs-window-item>
            </v-tabs-window>
            </v-card-text>
        </v-card>
        <template v-slot:actions>
            <!-- <v-checkbox style="height:5px;margin-top: 0px;"  label="EAN13"></v-checkbox> -->
            <v-btn class="ms-auto" text="Annuler" @click="dialogaAjout = false" style="text-align: left;"></v-btn>
            <v-btn v-if="tab!='art'" class="ms-auto" text="Ajouter" @click="addArticle();dialogaAjout = false"></v-btn>
            <v-btn v-if="tab=='art'" class="ms-auto" text="Ajouter" @click="getArticle()"></v-btn>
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
          :text="`${articleToDelete.type=='color'?'Vous voulez vraiment supprimer la couleur '+articleToDelete.art.couleur+' ?':'Vous voulez vraiment supprimer la référence '+articleToDelete.art.reference_y2+' ?'}`"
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
          v-model="commandeNotExist.exist"
          width="auto"
      >
          <v-card
          max-width="400"
          prepend-icon="$error"
          :text="commandeNotExist.new=='rien'?`La commande numéro ${commandeNotExist.numero} n'existe pas`:(commandeNotExist.new=='new'?`La commande numéro ${commandeNotExist.numero} a été créé`:`La commande numéro ${commandeNotExist.numero} a été importé`)"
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
    </div>
</template>
<script setup>
    import { reactive, onMounted, ref, computed, watch } from 'vue'
    import axios from 'axios'
    import store from './store'
    import router from './router'
    import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    } from 'chart.js'
    import { Pie } from 'vue-chartjs'
    import { useRoute, onBeforeRouteUpdate } from 'vue-router'
    let deleteDialog=ref(false)
    let srcImage=ref()
    let imageDialog=ref(false)
    const zoom = ref(600)
    let commandeNotExist=ref({exist:false,numero:''})
    function zoomOut () {
        zoom.value = (zoom.value - 10) || 0
    }
    function zoomIn () {
        zoom.value = (zoom.value + 10) || 100
    }
    let EAN13Choice=ref(false)
    //
    const route = useRoute()
    const id = ref(null)
    const num = ref(null)
    const currentUrl = ref('')
    const error = ref('')
    defineProps({
        id: String,
        num: [String, Number],
    })
    const loadParams = () => {
        if(route.params.id&&route.params.num){
            try {
                id.value = route.params.id
                num.value = route.params.num
                currentUrl.value = window.location.href
                
                console.log('Params reçus:', { id: id.value, num: num.value })
                // if(router.currentRoute.value.params.id&&router.currentRoute.value.params.num){
                    getCommandeNegoce (num.value,id.value)
                // }
                if (!id.value || !num.value) {
                error.value = 'Paramètres manquants'
                }
            } catch (err) {
                error.value = err.message
            }
        }
    }
        //
    let negoce=ref({
        title:{
            libelle:'BON DE COMMANDE',
            saison:'SPRING - SUMMER 2026',
            dateModif:'2025-09-25'
        },
        fournisseur:{
            date:'2025-10-01',
            nomClient:'Test',
            codeClient:'code_test',
            agent:'agent_test',
            codeAgent:'code_agent',
            libCommande:'testcommande',
            etablissement:'NEGO',
            type:'MEP'
        },
        client:{
            enseigne:'enseigne',
            raisonSociale:'test',
            tvaSiret:'TVA_TEST',
            dateLivraison:'2025-10-15',
            adresseLiv:'Adresse liv',
            adresseFac:'Adresse Fac',
            contact:'contact_test',
            email:'emailtest',
            telephone:'0769',
            siteweb:'site',
            remarque:'Remarque'
        },
        fraisPort:20,
        articles:{
            'ET90':
            {
                '080-0EMAD013':{
                    '1000005926069':
                    {
                        reference_y2:'080-0EMAD013',
                        codebarre:'1000005926069',
                        code_couleur:'01',
                        couleur:'Noir',
                        codebarre:'3663779244609',
                        ean13_y2:'',code_theme:'ET90',
                        theme:'MADRAS',
                        marque:'etrier',
                        designation:'Porte-cartes',
                        vte_euro:59,
                        vte_negoce:25,
                        qte:0
                    }
                }
            }
        },
        //             '1000000000002':
        //             {
        //                 reference_y2:'080-0EMAD013',
        //                 code_couleur:'002',
        //                 couleur:'Rouge',
        //                 codebarre:'1000000000002',
        //                 ean13_y2:'',code_theme:'ET90',
        //                 theme:'SOSOMAO',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:2
        //             },
        //             '1000000000003': {
        //                 reference_y2:'080-0EMAD013',
        //                 code_couleur:'003',
        //                 couleur:'Beige',
        //                 codebarre:'1000000000003',
        //                 ean13_y2:'',code_theme:'ET90',
        //                 theme:'SOSOMAO',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:4
        //             }
        //         },
        //         '080-0EMAD011':{
        //             '1000000000001':
        //             {
        //                 reference_y2:'080-0EMAD011',
        //                 code_couleur:'001',
        //                 couleur:'Noir',
        //                 codebarre:'',
        //                 ean13_y2:'',code_theme:'ET90',
        //                 theme:'SOSOMAO',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:0
        //             },
        //             '1000000000002':
        //             {
        //                 reference_y2:'080-0EMAD011',
        //                 code_couleur:'002',
        //                 couleur:'Rouge',
        //                 codebarre:'',
        //                 ean13_y2:'',code_theme:'ET90',
        //                 theme:'SOSOMAO',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:2
        //             },
        //             '1000000000003': {
        //                 reference_y2:'080-0EMAD011',
        //                 code_couleur:'003',
        //                 couleur:'Beige',
        //                 codebarre:'1000000000003',
        //                 ean13_y2:'',code_theme:'ET90',
        //                 theme:'SOSOMAO',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:4
        //             }
        //         }
        //     },
        //     'ET102':
        //     {
        //         '709-ETRA004S':{
        //             '1000000000001':
        //             {
        //                 reference_y2:'709-ETRA004S',
        //                 code_couleur:'001',
        //                 couleur:'Noir',
        //                 codebarre:'1000000000001',
        //                 ean13_y2:'',code_theme:'ET102',
        //                 theme:'SOSOMA3',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:0
        //             },
        //             '1000000000002':
        //             {
        //                 reference_y2:'709-ETRA004S',
        //                 code_couleur:'002',
        //                 couleur:'Rouge',
        //                 codebarre:'1000000000001',
        //                 ean13_y2:'',code_theme:'ET102',
        //                 theme:'SOSOMA3',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:2
        //             },
        //             '1000000000003': {
        //                 reference_y2:'709-ETRA004S',
        //                 code_couleur:'003',
        //                 couleur:'Beige',
        //                 codebarre:'1000000000003',
        //                 ean13_y2:'',code_theme:'ET102',
        //                 theme:'SOSOMA3',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:4
        //             }
        //         },
                
        //         '709-ETRA022L':{
        //             '1000000000001':
        //             {
        //                 reference_y2:'709-ETRA022L',
        //                 code_couleur:'001',
        //                 couleur:'Noir',
        //                 codebarre:'1000000000001',
        //                 ean13_y2:'',code_theme:'ET102',
        //                 theme:'SOSOMA3',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:0
        //             },
        //             '1000000000002':
        //             {
        //                 reference_y2:'709-ETRA022L',
        //                 code_couleur:'002',
        //                 couleur:'Rouge',
        //                 codebarre:'1000000000001',
        //                 ean13_y2:'',code_theme:'ET102',
        //                 theme:'SOSOMA3',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:2
        //             },
        //             '1000000000003': {
        //                 reference_y2:'709-ETRA022L',
        //                 code_couleur:'003',
        //                 couleur:'Beige',
        //                 codebarre:'1000000000003',
        //                 ean13_y2:'',code_theme:'ET102',
        //                 theme:'SOSOMA3',
        //                 marque:'etrier',
        //                 designation:'Sac à dos',
        //                 vte_euro:59,
        //                 vte_negoce:25,
        //                 qte:4
        //             }
        //         }
        //     }
        // },
        signature:{exist:false,link:'',file:''}

    })
    function nouvelleCommande(){
        negoce.value={
        title:{
            libelle:'BON DE COMMANDE',
            saison:'SPRING - SUMMER 2026',
            dateModif:'2025-09-25'
        },
        fournisseur:{
            date:'2025-10-01',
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
            dateLivraison:'2025-10-15',
            adresseLiv:'Adresse liv',
            adresseFac:'Adresse Fac',
            contact:'contact_test',
            email:'emailtest',
            telephone:'0769',
            siteweb:'site',
            remarque:'Remarque'
        },
        fraisPort:20,
        articles:{
            'ET90':
            {
                '080-0EMAD013':{
                    '1000005926069':
                    {
                        reference_y2:'080-0EMAD013',
                        codebarre:'1000005926069',
                        code_couleur:'01',
                        couleur:'Noir',
                        codebarre:'3663779244609',
                        ean13_y2:'',code_theme:'ET90',
                        theme:'MADRAS',
                        marque:'etrier',
                        designation:'Porte-cartes',
                        vte_euro:59,
                        vte_negoce:25,
                        qte:0
                    }
                }
            }
        },
        signature:{exist:false,link:'',file:''}
        }
        // console.log(negoce.value);
        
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

    // Options du graphique
    const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    
    } 
     
    const signature1 = ref(null)
    let colorFilter=ref()
    let authorized=computed(()=>{
        return  store.state.user.groupe=='N'?true:false
    })
    ref(false)
    let tab=ref()
    let dialogaAjout=ref(false)
    const panel = ref([0, 1])
    const readonly = ref(false)
    let rechercherArticle=ref()
    let rechercherArticleStatut=ref({statut:false,msg:''})
    function getArticle(){
        for (let theme in store.state.articles[731]){
            for(let ref in store.state.articles[731][theme]){
                if(ref==rechercherArticle.value){
                    selectArticle(theme,ref)
                    rechercherArticle.value=''
                    rechercherArticleStatut.value={statut:false}
                    return
                }
                for(let cab in store.state.articles[731][theme][ref]){
                    if(cab==rechercherArticle.value || rechercherArticle.value==store.state.articles[731][theme][ref][cab].ean13_y2){                    
                        articleToAdd.value={[cab]:
                            {
                            ...store.state.articles['731'][theme][ref][cab],qte:1
                            }
                        }
                        addArticle()
                        dialogaAjout.value=false
                        rechercherArticle.value=''
                        rechercherArticleStatut.value={statut:false}
                        return
                    }
                }
            }
        }
        rechercherArticleStatut.value={statut:true,msg:"L'article n'existe pas!"}
    }
  
    let articleToAdd=ref()
    
    function addArticle(){
      for(let art in articleToAdd.value){
        if(articleToAdd.value[art].qte){
            if(!negoce.value.articles[articleToAdd.value[art].code_theme]){
                negoce.value.articles={
                    ...negoce.value.articles,
                    [articleToAdd.value[art].code_theme]: negoce.value.articles[articleToAdd.value[art].code_theme]=
                    {...negoce.value.articles[articleToAdd.value[art].code_theme],
                        [articleToAdd.value[art].reference_y2]:{
                            [articleToAdd.value[art].codebarre]:articleToAdd.value[art]
                        }
                    }
                }
                
            }
            else if(!negoce.value.articles[articleToAdd.value[art].code_theme][articleToAdd.value[art].reference_y2]){               
                negoce.value.articles[articleToAdd.value[art].code_theme]=
                {...negoce.value.articles[articleToAdd.value[art].code_theme],
                    [articleToAdd.value[art].reference_y2]:{
                        [articleToAdd.value[art].codebarre]:articleToAdd.value[art]
                    }
                }
            }else if(!negoce.value.articles[articleToAdd.value[art].code_theme][articleToAdd.value[art].reference_y2][articleToAdd.value[art].codebarre]){             
                negoce.value.articles[articleToAdd.value[art].code_theme][articleToAdd.value[art].reference_y2]=
                {...negoce.value.articles[articleToAdd.value[art].code_theme][articleToAdd.value[art].reference_y2],
                    [articleToAdd.value[art].codebarre]:articleToAdd.value[art]
                }
            }
        }
      }
      
    }
    let articleToAddTab=ref([])
    function etatStock(article){
        if(article.stock){
            if(article.stock.NEGO&&article.stock.NEGO>=30){
                return {icon:"$success",color:"success"}
            }else if(article.stock.NEGO&&article.stock.NEGO>=10){
                return {icon:"$info",color:"primary"}
            }else if(article.stock.NEGO&&article.stock.NEGO>=3){
                return {icon:"$info",color:"warning"}
            }else{
                return {icon:"$error",color:"error"}
            }
            
        }else{
            return {icon:"mdi-delete-forever",color:"error"}
        }
        
    }
    function gererateEAN13(cab){
        // console.log('test',store.state.cab);
        let ean=Number(cab)
        let ean13=ean.toString().substring(0,12)
        let c=Number(ean13[0])+Number(ean13[2])+Number(ean13[4])+Number(ean13[6])+Number(ean13[8])+Number(ean13[10])
        let b= 3*(Number(ean13[1])+Number(ean13[3])+Number(ean13[5])+Number(ean13[7])+Number(ean13[9])+Number(ean13[11]))
        let cle=(10-(b+c)%10)%10
        return ean13+cle.toString()!=cab&&cab!=''?{erreur:true,color:'red'}: {erreur:false}
    }
      let rules=(value)=>{
        if (value){
            return [true]
        } else{
            return [`Le ean13 n'est pas en bon format`]
        }
        
    }
    function selectArticle(theme,codeArticle){
        
        
        rechercher.value=''
        rechercherArticleStatut=ref({statut:false,msg:''})
        if(codeArticle){
            articleToAddTab.value=[]
            
            // let tabPrec=tab.value
            tab.value="one"
            for(let art in store.state.articles['731'][theme][codeArticle]){
                if(!negoce.value.articles[theme]){
                    store.state.articles['731'][theme][codeArticle][art]={
                        ...store.state.articles['731'][theme][codeArticle][art],qte:0
                        }
                        articleToAddTab.value.push(store.state.articles['731'][theme][codeArticle][art])
                }else{
                    if(!negoce.value.articles[theme][codeArticle]){
                    store.state.articles['731'][theme][codeArticle][art]={
                        ...store.state.articles['731'][theme][codeArticle][art],qte:0
                        }
                        articleToAddTab.value.push(store.state.articles['731'][theme][codeArticle][art])
                    }else{
                        if(!negoce.value.articles[theme][codeArticle][art]){
                            store.state.articles['731'][theme][codeArticle][art]={
                            ...store.state.articles['731'][theme][codeArticle][art],qte:0
                            }
                            articleToAddTab.value.push(store.state.articles['731'][theme][codeArticle][art])
                        }  
                    }
                }
                
                
            }
            articleToAdd.value= store.state.articles['731'][theme][codeArticle]
            articleToAddTabFilter.value=articleToAddTab.value
            // if(tabPrec=='art'){
            //     addArticle()
            // }
            // console.log(articleToAddTabFilter.value);
            
        }else{
            if(theme){
                articleToAddTab.value=[]
                tab.value="two"
                articleToAdd.value= store.state.articles['731'][theme]
                for(let ref in store.state.articles['731'][theme]  ){
                    if(!negoce.value.articles[theme]){
                        articleToAddTab.value.push({code:ref,libelle:store.state.articles['731'][theme][ref][Object.keys(store.state.articles['731'][theme][ref])[0]].designation,theme:store.state.articles['731'][theme][ref][Object.keys(store.state.articles['731'][theme][ref])[0]].code_theme})
                    }else{
                        if(!negoce.value.articles[theme][ref]){
                          articleToAddTab.value.push({code:ref,libelle:store.state.articles['731'][theme][ref][Object.keys(store.state.articles['731'][theme][ref])[0]].designation,theme:store.state.articles['731'][theme][ref][Object.keys(store.state.articles['731'][theme][ref])[0]].code_theme})  
                        }
                    }
                }
                articleToAddTabFilter.value=articleToAddTab.value
            }
            else{   
                // console.log(articleToAddTabFilter.value);             
                articleToAddTab.value=[]
                tab.value="three"
                articleToAdd.value= store.state.articles['731']
                for(let th in store.state.articles['731'] ){
                    if(!negoce.value.articles[th]){
                        articleToAddTab.value.push({code:th,libelle:store.state.articles['731'][th][Object.keys(store.state.articles['731'][th])[0]][Object.keys(store.state.articles['731'][th][Object.keys(store.state.articles['731'][th])[0]])[0]].theme})
                    }
                }
                articleToAddTabFilter.value=articleToAddTab.value
            }
            
        }
    }
    let articleToDelete=ref()
    function supprimer(){
        if(articleToDelete.value.type=='color'){
            if(Object.keys(negoce.value.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2]).length>1){
            delete negoce.value.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2][articleToDelete.value.art.codebarre];
        }else{
            if(Object.keys(negoce.value.articles[articleToDelete.value.art.code_theme]).length>1){
                delete negoce.value.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2];
            }else{ 
                if(Object.keys(negoce.value.articles).length>1){
                    delete negoce.value.articles[articleToDelete.value.art.code_theme]
                }
            }
        }
        }else{
            if(Object.keys(negoce.value.articles[articleToDelete.value.art.code_theme]).length>1){
                delete negoce.value.articles[articleToDelete.value.art.code_theme][articleToDelete.value.art.reference_y2];
            }else{ 
                if(Object.keys(negoce.value.articles).length>1){
                    delete negoce.value.articles[articleToDelete.value.art.code_theme]
                }
            }
        }
        // console.log(negoce.value.articles);
        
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
            totale+=Number(params[el].qte)*params[el].vte_negoce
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
                totale+=Number(params[el][el1].qte)*params[el][el1].vte_negoce
            }
        }
        return totale.toFixed(2)
    }
    function totaleHtCde2(params) {
        let totale=0
        let qte=0
        for(let el in params){
            for (let el1 in params[el]){
                for(let el2 in params[el][el1]){
                    totale+=Number(params[el][el1][el2].qte)*params[el][el1][el2].vte_negoce
                    qte+=params[el][el1][el2].qte
                }
                
            }
        }
        return {
            totale:totale.toFixed(2),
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
        let params=negoce.value.articles
        for(let el in params){
            tab.push(params[el][Object.keys(params[el])[0]][Object.keys(params[el][Object.keys(params[el])[0]])[0]].theme)
            
            colorTab.push(colorPalette[i])
            i++
            for (let el1 in params[el]){
                for(let el2 in params[el][el1]){
                    qte+=params[el][el1][el2].qte
                } 
            }
            tabQte.push(qte),
            qte=0
        }
        return {tabTheme:tab,colorTab:colorTab,tabQte:tabQte}
    }
    const save = (t) => {
        negoce.value.signature.exist=true
        negoce.value.signature.link=signature1.value.save(t)      
    }
    
    const clear = () => {
        signature1.value.clear()
    }
    
    const undo = () => {
        signature1.value.undo();
    }
    const handleDisabled = () => {
        state.disabled = !state.disabled
    }
    const isEmpty = () => {
        signature1.value.isEmpty()
    }
    let rechercher=ref()
    let articleToAddTabFilter=ref()
    watch(rechercher,()=>{
        let regex = new RegExp(rechercher.value, "i")
        if(tab.value=='one'){
            articleToAddTabFilter.value=articleToAddTab.value.filter(el=>(`${el.code_couleur}${el.couleur}${el.codebarre}${el.ean13_y2}`).match(regex))
        }else{
            articleToAddTabFilter.value=articleToAddTab.value.filter(el=>(`${el.code}${el.libelle}`).match(regex))
        } 
    })
    function getArticles(){
        store.commit('updateWaiting')
        let params=
        {   
            marques:'731',
            collections:'H25,E25,E24,H24'
        }
        let url=    `https://my.edisac.com/api/articlesdeep`
        let config = {
        method: 'get',
        url: url,
        params:params
        };
        return   axios.request(config)
        .then((response) => {
            store.commit('addArticles',response.data.articles) 
            store.commit('updateWaiting')    
        })
        .catch((error) => {
        console.log(error);
        });
        
    }
    
    async  function sendImages(){
       if(negoce.value.signature.exist){
            let data = {
                reception:Math.round(new Date().getTime() / 1000),
                signature:negoce.value.signature.link,
                }
            let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: 'https://my.edisac.com/api/upload',
            headers: { 
                'Content-Type': 'application/json'
            },
            data : data
            }
            return axios.request(config)
            .then((response) => { 
                
                negoce.value.signature.file=response.data.signature        
            })
            .catch((error) => {
            console.log(error);
            });
       }
        
    }
    let numneg=ref()
    async function getCommandeNegoce (numnegtoget,id){
        store.commit('updateWaiting')
        let url=    `https://my.edisac.com/api/negoce`
        let config = {
        method: 'get',
        url: url,
        params:{
            id:id,
            numero:numnegtoget}
        };
        return   axios.request(config)
        .then((response) => {
            store.commit('updateWaiting')
            if(response.data.exist){
                store.commit('addUser',{groupe:response.data.groupe})
                negoce.value=response.data
                commandeNotExist.value={exist:true,numero:numnegtoget,new:'old'}
            }else{
                router.replace({ path: '/login' }) 
                commandeNotExist.value={exist:true,numero:numnegtoget,new:'rien'}
            }
        })
        .catch((error) => {
        console.log(error);
        });
    }
    
    async  function sendCommandeNegoce(){
        // await sendImages()
        let data = negoce.value 
        let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://my.edisac.com/api/negoce',
        headers: { 
            'Content-Type': 'application/json'
        },
        data : data
        }
        // console.log(data);
        
        return axios.request(config)
        .then((response) => { 
            // console.log(response.data);
            commandeNotExist.value={exist:true,numero:response.data.numero,new:'new'}
            
        })
        .catch((error) => {
        console.log(error);
        });
    }

    onBeforeRouteUpdate((to, from) => {
        loadParams()
    })
    onMounted(()=>{
        getArticles()
        loadParams()
        console.log(router.currentRoute.value);
        
        
        
    })
    
</script>
<style>
.v-expansion-panel-title{
   height: 10px; 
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
.entete.sticky {
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 2;
}

/*  */
.currency-input-container {
  position: relative;
  display: inline-block;
  max-width: 300px;
  width: 100%;
}

.modern-currency-input {
  width: 100%;
  padding: 1px 45px 1px 20px;
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 500;
  background-color: #ffffff;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: right;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #1a1a1a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.modern-currency-input:focus {
  outline: none;
  border-color: #0066ff;
  box-shadow: 0 4px 16px rgba(0, 102, 255, 0.15);
  transform: translateY(-1px);
}

.modern-currency-input:hover {
  border-color: #b3c7d9;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.modern-currency-input::placeholder {
  color: #9aa6b8;
  font-weight: 400;
}

.currency-symbol {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: 600;
  color: #66758a;
  font-size: 18px;
  pointer-events: none;
  transition: color 0.3s ease;
}

.modern-currency-input:focus + .currency-symbol {
  color: #0066ff;
}

/* États de validation */
.modern-currency-input:valid {
  border-color: #00c853;
}

.modern-currency-input:invalid:not(:placeholder-shown) {
  border-color: #ff4444;
}
/*  */
</style>