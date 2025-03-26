    <template>
        <div class="pa-4 text-center">
        <v-dialog
            v-model="editDialog"
            max-width="600"
        >
        <form action="" @submit.prevent="modifier()">
        <v-card
            title="modifier un article"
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
                            label="Marques"
                            :items="itemsMarques"
                            v-model="marque"
                            variant="outlined"
                            :rules="rules(marque)"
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
                            :rules="rules(theme)"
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
                            :rules="rules(composition)"
                        ></v-combobox>
                    </v-col>
    
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="Prix PVC"
                        v-model="prixPVC"
    
                        prefix="€"
                        :rules="rules(prixPVC)"
                    ></v-text-field>
                    </v-col>
    
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-combobox
                            clearable
                            label="SousFamille"
                            :items="itemsSousFamille.sort()"
                            v-model="sousFamille"
                            variant="outlined"
                            :rules="rules(sousFamille)"
                        ></v-combobox>
                    </v-col>
    
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-combobox
                            clearable
                            label="Lib Couleur"
                            :items="itemsCouleur"
                            v-model="couleur"
                            variant="outlined"
                            :rules="rules(couleur)"
                        ></v-combobox>
                    </v-col>
    
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="Prix Achat"
                        v-model="prixAchat"
                        prefix="€"
                        :rules="rules(prixAchat)"
                    ></v-text-field>
                    </v-col>
    
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="QTE"
                        v-model="qteCommande"
                    ></v-text-field>
                    
                    </v-col>
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="Poid"
                        v-model="poid"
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
                    ></v-text-field>
                    
                    </v-col>
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="Litrage"
                        v-model="litrage"
                    ></v-text-field>
                    
                    </v-col>
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="Fournisseur"
                        v-model="codeFournisseur"
                    ></v-text-field>
                    
                    </v-col>
                    <v-col
                    cols="11"
                    md="4"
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
                    
                    </v-col>
                    <v-col
                    cols="12"
                    md="4"
                    sm="6"
                    >
                    <v-text-field
                        label="Nombre"
                        v-model="nbre"
                    ></v-text-field>
                    
                    </v-col>
                </v-row>
    
                <small class="text-caption text-medium-emphasis">*indicates required field</small>
                </v-card-text>
    
                <v-divider></v-divider>

                <template v-slot:actions>

                    <v-card-actions>
                        <v-btn
                            text="Annuler"
                            @click="editDialog = false"
                            variant="plain"
                            color="red"
                        ></v-btn>
                        <v-btn
                            color="primary"
                            text="modifier"
                            @click="modifier();editDialog = false"
                            variant="plain"
                        ></v-btn>
                    </v-card-actions>  
                </template>
    
            </v-card>
        </form>
        </v-dialog>
    </div>              
</template>
  <script setup>
  import { ref,computed, } from 'vue';
  import store from './store';
    const props=defineProps({
    itemtoEdit:Object
    })
    let editDialog=defineModel()
    const modifier=()=>{
            store.commit('editRowArticle',article.value)
        }
    let itemsMarques=computed(()=>{return store.state.marques})
    let itemsThemes=ref(['FRP-Fripe','PTC-Particulier','LUX-Luxe'])
    let itemsComposition=ref(['03-Cuir','06-Synthétique','44-Textile'])
    let itemsSousFamille=computed(()=>{
            let arr=store.state.familles.map(el=>el=el.split('|')[2])
            return arr.filter((x, i) => arr.indexOf(x) === i)
        })
    let itemsCouleur=ref(['black','red','green'])
    let couleur=ref(props.itemtoEdit.libCouleur)
    let sousFamille=ref(props.itemtoEdit.sousFamille)
    let marque=ref(props.itemtoEdit.marque)
    let theme=ref(props.itemtoEdit.theme)
    let composition=ref(props.itemtoEdit.composition)
    let prixPVC=ref(props.itemtoEdit.prixPublicTTC)
    let prixAchat=ref(props.itemtoEdit.prixAchatHT)
    let remarque=ref(props.itemtoEdit.remarque)
    let codeFournisseur=ref(props.itemtoEdit.codeFournisseur)
    let litrage=ref(props.itemtoEdit.litrage)
    let dimensions=ref(props.itemtoEdit.dimensions)
    let poid=ref(props.itemtoEdit.poidnet)
    let qteCommande=ref(props.itemtoEdit.qteCommande)
    let article=computed(()=> {
        return {
        marque:  marque.value,
        theme:  theme.value,
        composition:  theme.value,
        prixPublicTTC:  prixPVC.value,
        sousFamille:  sousFamille.value,
        libCouleur:  couleur.value,
        prixAchatHT:  prixAchat.value,
        qteCommande:  qteCommande.value,
        poidnet:  poid.value,
        dimensions:  dimensions.value,
        litrage:  litrage.value,
        codeFournisseur:  codeFournisseur.value,
        remarque:  remarque.value,
        totalBrut:  qteCommande.value&&prixAchat.value?qteCommande.value*prixAchat.value:0,
        coefBrut:  prixAchat.value&&prixPVC.value?Number(prixPVC.value/prixAchat.value).toFixed(2):0,
        totalPVpublic:  qteCommande.value&&prixPVC.value?qteCommande.value*prixPVC.value:0
        
        }
    })
    let rules=(value)=>{
    if (value) return [true]
        return [`Vous devez renseigner le ${[value]}`]
    }
          
  </script>
  