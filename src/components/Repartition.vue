<template>
      <v-dialog
        v-model="repartDialog"
        width="auto"
      >
        <v-card 
          max-width="400"
          prepend-icon="mdi-book-edit"
          :text="`${props.articleRepart.type=='color'?'Modification de la répartition couleur ':'Modification de la répartition de la référence '}`"
          title="Répartition"
        >
            <v-card style="overflow-y: auto;" v-if="!couleurTaille">
                <v-container class="bg-lightblue py-6" style="max-width: 500px;" >
                    <v-card elevation="2" class="pa-4" >
                    <v-card-title class="text-subtitle-1 px-0 pt-0 d-flex flex-wrap ga-1">
                        <v-btn size="x-small" variant="tonal" color="red" prepend-icon="mdi-restore" @click="initQtes()">Init</v-btn>
                        <v-btn
                            v-for="(codes, groupe) in groupesVisibles"
                            :key="groupe"
                            size="x-small"
                            variant="tonal"
                            color="primary"
                            :title="codes.join(', ')"
                            @click="mettreUn(codes)"
                        >{{ groupe }}</v-btn>
                        <v-btn size="x-small"  variant="tonal" color="success" title="+1 pour les boutiques déjà réparties (sauf DWEB, DMIN, DMAX)" @click="incrementer()">+</v-btn>
                    </v-card-title>
                        <div v-if="estChaussure" class="text-caption text-orange-darken-2 mb-2">
                            Chaussures : vendues uniquement à {{ BOUTIQUES_CHAUSSURES.join(', ') }}
                        </div>
                        <v-row dense>
                            <v-col cols="3" v-for="etab in fields">
                                <v-text-field
                                    :label="etab.code"
                                    v-model="etab.value"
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
          <!-- <template v-slot:actions> -->

            <v-alert
                v-if="erreurEnregistrement"
                type="error"
                variant="tonal"
                density="compact"
                class="mx-4 mb-2"
                closable
                @click:close="erreurEnregistrement = ''"
            >{{ erreurEnregistrement }}</v-alert>

            <v-card-actions v-if="!couleurTaille">
                <v-btn
                    text="Fermer"
                    @click="repartDialog = false"
                    variant="plain"
                    color="red"
                    :disabled="enregistrement"
                ></v-btn>

                <v-btn
                    color="success"
                    text="Valider"
                    @click="setRepart()"
                    variant="plain"
                    :loading="enregistrement"
                ></v-btn>

            </v-card-actions>

            <!-- Choix des déclinaisons auxquelles appliquer la répartition (couleur avec tailles) -->
            <template v-if="couleurTaille">
                <v-card-text class="pt-2">
                    <div class="text-subtitle-2 mb-1">Appliquer la nouvelle répartition sur :</div>
                    <div class="d-flex flex-wrap ga-1 mb-3">
                        <v-chip
                            v-for="r in resumeRepart"
                            :key="r.code"
                            size="x-small"
                            variant="tonal"
                            color="primary"
                            label
                        >{{ r.code }} <b class="ms-1">{{ r.value }}</b></v-chip>
                        <span v-if="!resumeRepart.length" class="text-caption text-medium-emphasis">Répartition vide</span>
                    </div>
                    <v-list class="pa-0" bg-color="transparent">
                        <v-list-item
                            v-for="choix in choixPortee"
                            :key="choix.key"
                            :disabled="enregistrement || !choix.nb"
                            :active="choixEnCours === choix.key"
                            color="primary"
                            rounded="lg"
                            border
                            class="mb-2"
                            @click="choisirPortee(choix)"
                        >
                            <template #prepend>
                                <v-avatar :color="choix.couleur" variant="tonal" size="36">
                                    <v-icon :icon="choix.icone" size="20"></v-icon>
                                </v-avatar>
                            </template>
                            <v-list-item-title class="text-body-2 font-weight-medium" style="white-space: normal;">
                                {{ choix.titre }} <b>{{ choix.cible }}</b>
                            </v-list-item-title>
                            <v-list-item-subtitle class="text-caption">
                                {{ choix.nb }} article{{ choix.nb > 1 ? 's' : '' }} modifié{{ choix.nb > 1 ? 's' : '' }}
                            </v-list-item-subtitle>
                            <template #append>
                                <v-progress-circular v-if="enregistrement && choixEnCours === choix.key" indeterminate size="18" width="2" color="primary"></v-progress-circular>
                                <v-icon v-else icon="mdi-chevron-right" size="18"></v-icon>
                            </template>
                        </v-list-item>
                    </v-list>
                </v-card-text>
                <v-card-actions>
                    <v-btn
                        prepend-icon="mdi-arrow-left"
                        text="Retour"
                        variant="plain"
                        :disabled="enregistrement"
                        @click="couleurTaille = false; erreurEnregistrement = ''"
                    ></v-btn>
                </v-card-actions>
            </template>
        </v-card>
      </v-dialog>

</template>
<script setup>
    import { reactive, onMounted, ref, computed, watch, toRaw, onBeforeMount } from 'vue'
    import axios from 'axios'
    import store from '../store'
    import { chargerEtablissements, groupe, boutiquesChaussures } from '../outils/etablissements'
const props = defineProps({
      article: {
        type: Object,
        required: true
      },
      articleRepart: {
        type: Object,
        required: true
      }
      
    })
    const repartDialog = defineModel()
    // Boutiques de la grille : groupes France, Belgique et Etrier (GET /api/etablissements), puis DWEB, DMIN, DMAX.
    // Ordre habituel de la grille conservé ; une nouvelle boutique s'ajoute à la fin, une boutique fermée disparaît.
    const ORDRE_GRILLE = ['MN01', 'LI02', 'DK03', 'FT04', 'RO06', 'EN11', 'HB21', 'AR09', 'CO18', 'BR08', 'OO10', 'NP19', 'GE22', 'VX05', 'CA24', 'PR25']
    function construireChamps() {
        const anciens = new Map((fields?.value || []).map(f => [f.code, f.value]))
        const boutiques = ['france', 'belgique', 'etrier'].flatMap(groupe)
        const codes = [
            ...ORDRE_GRILLE.filter(c => boutiques.includes(c)),
            ...boutiques.filter(c => !ORDRE_GRILLE.includes(c)),
            'DWEB', 'DMIN', 'DMAX'
        ]
        return codes.map(code => ({ code, value: anciens.get(code) ?? '' }))   // valeurs déjà saisies ou lues conservées
    }
    let fields = ref([])
    fields.value = construireChamps()
    chargerEtablissements().then(() => { fields.value = construireChamps() })
    // Groupes d'établissements des mini boutons
    const GROUPES = computed(() => ({
        France: groupe('france'),
        Belgique: groupe('belgique'),
        Etrier: groupe('etrier')
    }))
    // Init : vide toutes les quantités
    function initQtes() {
        for (const f of fields.value) f.value = ''
    }
    // Met 1 pour les établissements du groupe (les autres ne changent pas)
    function mettreUn(codes) {
        for (const f of fields.value) if (codes.includes(f.code) && autorise(f.code)) f.value = 1
    }
    // + : ajoute 1 aux établissements dont la répartition n'est pas vide ni 0 (sauf DWEB, DMIN, DMAX)
    const HORS_INCREMENT = ['DWEB', 'DMIN', 'DMAX']
    function incrementer() {
        for (const f of fields.value) {
            const q = Number(f.value)
            if (HORS_INCREMENT.includes(f.code) || !autorise(f.code) || f.value === '' || f.value === null || !Number.isFinite(q) || q === 0) continue
            f.value = q + 1
        }
    }
    // Chaussures (code_rayon 'C') : vendues uniquement dans ces boutiques.
    // Les champs restent saisissables ; seuls les boutons (groupes et +) se limitent à ces boutiques.
    // Liste lue dans l'API (ETAB_CHAUSSURES du .env, défaut MN01, HB21, RO06)
    const BOUTIQUES_CHAUSSURES = computed(() => boutiquesChaussures())
    const estChaussure = computed(() => String(props.article?.code_rayon ?? '').trim().toUpperCase() === 'C')
    const autorise = (code) => !estChaussure.value || BOUTIQUES_CHAUSSURES.value.includes(code)
    // Boutons de groupe affichés : pour une chaussure, seulement les groupes qui ont une boutique autorisée,
    // réduits à ces boutiques (France → MN01, HB21, RO06 ; Belgique et Etrier masqués)
    const groupesVisibles = computed(() => Object.fromEntries(
        Object.entries(GROUPES.value)
.map(([groupe, codes]) => [groupe, codes.filter(autorise)])
            .filter(([, codes]) => codes.length)
    ))
    function convertArrayToObject(arr) {
        return arr.reduce((acc, item) => {
            acc[item.code] = item.value;
            return acc;
        }, {});
    }

        // Utilisation
    // const result = convertArrayToObject(tableau);
        // Résultat: { MN01: '', LI02: '', DK03: '', ... }
    async function getRepart(article) {
        try {
            const config = { method: 'get',
                maxBodyLength: Infinity,
                url: `/cegid-api/Y2/98661025_001_PROD/api/inventory-quantities/v1?barcodes=${article?.codebarre}&fields=Replenishment`, //
                headers: { 
                    'Authorization': `Bearer ${store.state.user.token_y2}`, 
                    'Content-Type': 'application/json' 
                }
            }
            const response = await axios.request(config)
            if(!response.data?.[0]?.stores) return;
            // Créer un Map pour accès rapide
            // console.log(response.data);
            const fieldMap = new Map(fields.value.map(f => [f.code, f]));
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
            return fields.value;
        } catch(error) {
            console.error('Erreur getRepart:', error);
        }
    }
    let couleurTaille=ref(false)
    function setRepart(key,value){
    if(props.articleRepart.type!='ref' && !key && !value && props.article.taille){
        couleurTaille.value=true
    }else if (props.articleRepart.type!='ref' && key && props.article.taille){
        isChanged.value.repart=true

        for(let cab in store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2]){
            if(store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab][key]==props.article[key])
            {
                store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab]=
                {...store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab],
                    repart:convertArrayToObject(fields.value),
                    repartChanged:true
                }
                
            }
        }
        validerArticles ()

    }else{
        isChanged.value.repart=true
        if(props.articleRepart.type=='ref'){
            for(let cab in store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2]){
                store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab] =
                {...store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab],
                    repart:convertArrayToObject(fields.value),
                    repartChanged:true
                }
                
            }
        }else{
            for(let cab in store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2]){
                if(store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab].code_couleur==props.article.code_couleur)
                {
                    store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab]=
                    {...store.state.articles[props.article.code_marque][props.article.code_theme][props.article.reference_y2][cab],
                        repart:convertArrayToObject(fields.value),
                        repartChanged:true
                    }
                    
                }
            }
        }
        validerArticles ()
        

    }
        
        
    }
    let isChanged=ref({
        repart:false
    })
    // Écran des choix (couleur avec tailles) : portée, articles concernés, état de l'enregistrement
    const enregistrement = ref(false)
    const erreurEnregistrement = ref('')
    const choixEnCours = ref('')
    const articlesRef = computed(() => store.state.articles?.[props.article.code_marque]?.[props.article.code_theme]?.[props.article.reference_y2] || {})
    const compter = (key) => Object.values(articlesRef.value).filter((a) => a?.[key] == props.article[key]).length
    const choixPortee = computed(() => [
        { key: 'code_couleur', titre: 'Toutes les tailles de la couleur', cible: props.article.couleur, icone: 'mdi-palette', couleur: 'deep-purple' },
        { key: 'code_taille', titre: 'Toutes les couleurs de la taille', cible: props.article.taille, icone: 'mdi-ruler', couleur: 'teal' },
        { key: 'codebarre', titre: 'Seulement', cible: `${props.article.couleur ?? ''} / ${props.article.taille ?? ''}`, icone: 'mdi-barcode', couleur: 'orange-darken-2' }
    ].map((c) => ({ ...c, nb: compter(c.key) })))
    // Répartition saisie (valeurs non vides), rappelée au-dessus des choix
    const resumeRepart = computed(() => fields.value.filter((f) => f.value !== '' && f.value !== null && f.value !== undefined))
    function choisirPortee(choix) {
        choixEnCours.value = choix.key
        setRepart(choix.key, props.article[choix.key])
    }
    async function validerArticles () {
        enregistrement.value = true
        erreurEnregistrement.value = ''
        let referenceCol=props.article
        let data = {articles:{...store.state.articles[referenceCol.code_marque][referenceCol.code_theme][referenceCol.reference_y2]},isChanged:isChanged.value,user:store.state.user}
        let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://my.edisac.com/api/articles',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
        },
        data : data
        }
        // loading.value=false
        return axios.request(config)
        .then((response) => { 
            isChanged.value={
                repart:false
            }
            couleurTaille.value=false
            repartDialog.value = false
        })
        .catch((error) => {
            console.error('Enregistrement de la répartition :', error)
            erreurEnregistrement.value = `La répartition n'a pas été enregistrée : ${error.response?.data?.message || error.message}`
        })
        .finally(() => {
            enregistrement.value = false
            choixEnCours.value = ''
        });
    }
    onBeforeMount(()=>{
        getRepart(props.article)
    })
    onMounted(()=>{
        getRepart(props.article)
    })
</script>