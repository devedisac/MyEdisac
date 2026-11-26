<template>
    <!-- <div class="container"> -->
        <!-- <span>Point de vente</span> -->
        <form action="" @submit.prevent="getArticles()">
            <v-sheet style="margin-top: 2em;margin-left:2em" width="200">
                <v-form  @submit.prevent>
                    <v-text-field 
                        clearable 
                        type="date" 
                        v-model="store.state.date"
                        label="Date" 
                        density="compact"
                        variant="outlined"
                        @change.prevent="setDate($event.target.value)" 
                    >
                    </v-text-field>
                    <v-combobox 
                    label="Point de vente"
                    :items="itemsEtabs"
                    v-model="store.state.etablissement"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <barcodeScanner></barcodeScanner>
                <h6>{{ scanBarCode }}</h6>
                <v-text-field
                    clearable
                    uppercase
                    v-model="filtreParams.reference"
                    label="Article"
                    variant="outlined"
                    density="compact"
                    @change.prevent=" store.commit('addBarcode',$event.target.value)" 
                ></v-text-field>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="marques"
                    :items="store.state.marques"
                    v-model="filtreParams.code_marque"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Thèmes"
                    :items="itemsThemes"
                    v-model="filtreParams.code_theme"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Rayons"
                    :items="itemsRayons"
                    v-model="filtreParams.code_rayon"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Familles"
                    :items="itemsFamilles"
                    v-model="filtreParams.code_famille"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="SousFamilles"
                    :items="itemsSousFamilles"
                    v-model="filtreParams.sousfamilles"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="Collections"
                    :items="itemsCollections"
                    v-model="filtreParams.collection"
                    variant="outlined"
                    density="compact"
                ></v-combobox>
                <v-combobox
                    clearable
                    chips
                    multiple
                    label="promo"
                    :items="['PBG','OUTLET','BF','SOLD1','SOLD2','SOLD3','SOLVP','BAG','PGEUSS','BRADER']"
                    v-model="filtreParams.type_promo"
                    variant="outlined"
                    density="compact"
                    @update:model-value="setPromo"
                ></v-combobox>
                <v-checkbox label="Stock?" style="margin-top: -10px;" v-model="filtreParams.enStock" density="compact"></v-checkbox>
                <v-checkbox 
                label="MonStock?" 
                style="margin-top: -30px;" 
                v-model="filtreParams.monStock" 
                density="compact"
                @update:model-value="filtreParams.monStock?filtreParams.enStock=true:''"
                ></v-checkbox>
                <v-checkbox label="Promo?" style="margin-top: -30px;" v-model="filtreParams.promo" density="compact" @update:model-value="!filtreParams.promo?filtreParams.type_promo=null:null"></v-checkbox>
                <v-btn class="mt-2"  @click="getArticles()" block type="submit">Submit</v-btn>
                <v-overlay v-model="store.state.waiting"></v-overlay>
                </v-form>
            </v-sheet>
        </form>
        <v-snackbar
            v-model="snackbar"
            :color="snackbarColor"
            :timeout="waiting?240000:timeout"
            location="top"
        >   
            <div v-if="waiting">
                <v-progress-linear
                    :model-value="skill"
                    striped
                    height="15"
                    color="deep-orange"
                    >
                    <template  v-slot:default="{ value }">
                        <span>{{ roundingEnabled ? value : value }}%</span>
                    </template>
                </v-progress-linear>
            </div>
            <div>
                {{ snackbarMessage }}
            </div>
            <template v-if="!waiting" v-slot:actions>
            <v-btn color="white" variant="text" @click="snackbar = false">
                Fermer
            </v-btn>
            </template>
            
        </v-snackbar>
</template>
<script setup>

    import { onMounted,computed,ref, watch } from 'vue';
    import axios from 'axios'
    import store from './store'
    import barcodeScanner from './barcodeScanner.vue';
    import router from './router'
    let waiting=ref(false)
    let timeout=ref(3000)
    let skill=ref(0)
    const roundingEnabled = ref(true)
    let itemsCollections=ref(['E23','E24','E25','E26','E27','H23','H24','H25','H26','H27','R23','R24','R25','R26','R27'])
    const itemsEtabs = ref(['DK03','MN01','EN11','FT04','LI02','RO06','AR09','CO18','HB21','BR08','NP10','GE22','OO10','CA24','VX05','PR25','LO07','WEDI','WENL','WEBE','WOOM','WETR','WCAM','DEPO','DWEB','NEGO','NGEXT','SHOPR','PHOTO','RECEP','DEFEC'])
    let filtreParams=ref({
        etablissement: [] ,
        code_acheteur: null ,
        code_pole: null ,
        code_marque: null ,
        code_theme:null ,
        code_rayon: null ,
        code_famille: null ,
        code_sousfamille: null ,
        reference:null ,
        collection: null ,
        type_promo:null ,
        promo: null ,
        enStock : true,
        monStock : null
    })
    const snackbar = ref(false)
    const snackbarMessage = ref('')
    const snackbarColor = ref('success')
    const showSnackbar = (message, color = 'success') => {
        snackbarMessage.value = message
        snackbarColor.value = color
        snackbar.value = true
    }
    let itemsThemes = computed(() => {
        //console.log(filtreParams.value.code_marque);
        
    if (!filtreParams.value.code_marque || filtreParams.value.code_marque.length === 0) {
        return [...new Set(store.state.themes.map(theme => theme.split('|')[0].trim()))]
    }
    
    const codesMarquesSelectionnes = filtreParams.value.code_marque.map(item => {
        if (typeof item === 'string') {
        return item.split('-')[0].trim()
        } else {
        return item.code ? item.code.split('-')[0].trim() : ''
        }
    }).filter(code => code !== '')

    return [...new Set(store.state.themes
        .filter(theme => {
        const themeParts = theme.split('|')
        if (themeParts.length < 2) return false
        
        const codeMarqueTheme = themeParts[1].trim()
        return codesMarquesSelectionnes.includes(codeMarqueTheme)
        })
        .map(theme => theme.split('|')[0].trim()))]
    })
    let itemsRayons = computed(() => {
    if (!filtreParams.value.code_marque || filtreParams.value.code_marque.length === 0) {
        return [...new Set(store.state.rayons.map(Rayon =>`${Rayon.split('|')[1].trim()} - ${Rayon.split('|')[2].trim()}` ))]
    }

    const codesMarquesSelectionnes = filtreParams.value.code_marque.map(item => {
        if (typeof item === 'string') {
        return item.split('-')[0].trim()
        } else {
        return item.code ? item.code.split('-')[0].trim() : ''
        }
    }).filter(code => code !== '')

    return [...new Set(store.state.rayons
        .filter(Rayon => {
        const RayonsParts = Rayon.split('|')
        //   //console.log(RayonsParts);
        
        if (RayonsParts.length < 2) return false
        //   //console.log(codesMarquesSelectionnes);
        
        const codeMarqueRayons = RayonsParts[0].trim()
        return codesMarquesSelectionnes.includes(codeMarqueRayons)
        })
        .map(Rayon =>`${Rayon.split('|')[1].trim()} - ${Rayon.split('|')[2].trim()}` ))]
    })
    let itemsFamilles = computed(() => {
    if (!filtreParams.value.code_marque || filtreParams.value.code_marque.length === 0) {
        return [...new Set(store.state.familles.map(Famille =>`${Famille.split('|')[2].trim()} - ${Famille.split('|')[3].trim()}` ))]
    }

    const codesMarquesSelectionnes = filtreParams.value.code_marque.map(item => {
        if (typeof item === 'string') {
        return item.split('-')[0].trim()
        } else {
        return item.code ? item.code.split('-')[0].trim() : ''
        }
    }).filter(code => code !== '')

    return [...new Set(store.state.familles
        .filter(Famille => {
        const FamillesParts = Famille.split('|')
        //   //console.log(RayonsParts);
        
        if (FamillesParts.length < 2) return false
        //   //console.log(codesMarquesSelectionnes);
        
        const codeMarqueFamilles = FamillesParts[0].trim()
        return codesMarquesSelectionnes.includes(codeMarqueFamilles)
        })
        .map(Famille =>`${Famille.split('|')[2].trim()} - ${Famille.split('|')[3].trim()}` ))]
    })
    let itemsSousFamilles = computed(() => {
    if (!filtreParams.value.code_marque || filtreParams.value.code_marque.length === 0) {
        return [...new Set(store.state.sousFamilles.map(SousFamille =>`${SousFamille.split('|')[3].trim()} - ${SousFamille.split('|')[4].trim()}` ))]
    }

    const codesMarquesSelectionnes = filtreParams.value.code_marque.map(item => {
        if (typeof item === 'string') {
        return item.split('-')[0].trim()
        } else {
        return item.code ? item.code.split('-')[0].trim() : ''
        }
    }).filter(code => code !== '')

    return [...new Set(store.state.sousFamilles
        .filter(SousFamille => {
        const SousFamillesParts = SousFamille.split('|')
        //   //console.log(RayonsParts);
        
        if (SousFamillesParts.length < 2) return false
        //   //console.log(codesMarquesSelectionnes);
        
        const codeMarqueSousFamilles = SousFamillesParts[0].trim()
        return codesMarquesSelectionnes.includes(codeMarqueSousFamilles)
        })
        .map(SousFamille =>`${SousFamille.split('|')[3].trim()} - ${SousFamille.split('|')[4].trim()}` ))]
    })
    function setPromo(){
        filtreParams.value.promo=filtreParams.value.type_promo&&filtreParams.value.type_promo.length>0?true:null
    }
   

    let scanBarCode=computed(()=>{
        return store.state.scanBarCode
    })
    let subTypeMap = ref({
        'promo': [],
        'stock': ['Stock'],
        'collec': [],
        'couleur': [],
        'taille': []
    })
    let totalCodeArticles=ref(0)
    async function getArticles(){   
        store.commit('updateWaiting')
        store.commit('updateComponent',router.currentRoute.value.name)
        subTypeMap.value = {
            'promo': [],
            'stock': ['Stock'],
            'collec': [],
            'couleur': [],
            'taille': []
        }
        
        let url=    `https://my.edisac.com/goapi/articlesdeep`
        let params={
            reference:filtreParams.value.reference?filtreParams.value.reference.trim().toUpperCase():null,
            marques:filtreParams.value.code_marque&&filtreParams.value.code_marque.length>0?`{${filtreParams.value.code_marque.map(x=>x=x.split("-")[0].trim())}}`:null,
            themes:filtreParams.value.code_theme&&filtreParams.value.code_theme.length>0?`{${filtreParams.value.code_theme.map(x=>x=x.split("-")[0].trim())}}`:null,
            rayons:filtreParams.value.code_rayon&&filtreParams.value.code_rayon.length>0?`{${filtreParams.value.code_rayon.map(x=>x=x.split("-")[0].trim())}}`:null,
            familles:filtreParams.value.code_famille&&filtreParams.value.code_famille.length>0?`{${filtreParams.value.code_famille.map(x=>x=x.split("-")[0].trim())}}`:null,
            sousfamilles:filtreParams.value.code_sousfamille&&filtreParams.value.code_sousfamille.length>0?`{${filtreParams.code_value.code_sousfamille.map(x=>x=x.split("-")[0].trim())}}`:null,
            collections:filtreParams.value.collection?filtreParams.value.collection:null,
            type_promo:filtreParams.value.type_promo?filtreParams.value.type_promo:null,
            promo:filtreParams.value.promo?filtreParams.value.promo:null,
            depot:store.state.etablissement,
            enStock:filtreParams.value.enStock?filtreParams.value.enStock:null,
            monStock:filtreParams.value.monStock?filtreParams.value.monStock:null
        }
        
        let config = {
        method : 'get',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${store.state.user.token}`   // ⬅️ Ajout du token
        },
        url : url,
        params : params
        };
        return   axios.request(config)
        .then((response) => {
            router.replace({ path: '/edisac' })
            store.state.mode=''
            totalCodeArticles.value=response.data.totalCodeArticles
            store.commit('addArticles',response.data.articles) 
            store.state.currentPage=1
            store.state.itemsPerPage=100
            store.commit('setArticlesBackUp',JSON.parse(JSON.stringify(response.data.articles))) 
            store.commit('updateComponent',router.currentRoute.value.name)
            store.commit('updateWaiting')    
            refreshPricesTheme(store.state.itemsEtablissemnt.etabDEPO.etabliss.includes(store.state.etablissement)?'WEDI':store.state.etablissement, store.state.date)  
        })
        .catch((error) => {
        //console.log(error);
        });
        
    }
    const CONCURRENCY = 10;
    //Par thème
    async function refreshPricesTheme(etablissement, date) {
        skill.value=0
        waiting.value=true
        showSnackbar(`Mise à jour des prix et stock en cours !`, 'danger')
        const subTypeMapLocal = {
            promo: [...subTypeMap.value.promo],
            collec: [...subTypeMap.value.collec],
            couleur: [...subTypeMap.value.couleur],
            taille: [...subTypeMap.value.taille],
        };

        // On aplatit toutes les références à traiter pour pouvoir les paralléliser proprement
        const allRefs = [];
        for (const marque in store.state.articles) {
            for (const theme in store.state.articles[marque]) {
                for (const ref in store.state.articles[marque][theme]) {
                    allRefs.push(store.state.articles[marque][theme][ref]);
                }
            }
        }
        // console.log(allRefs);
        
        await runWithConcurrency(allRefs, CONCURRENCY, async (reference) => {
            try {
                await refreshPriceTheme(reference, etablissement, date, subTypeMapLocal);
            } catch (error) {
                console.error('Erreur refreshPrice', error);
            }
           
            await refreshPeriodePromo(reference, etablissement)
        });

        // Un seul commit à la fin plutôt qu'à chaque article
        store.commit('setSubTypeMap', subTypeMapLocal);
        // store.state.progressDialog = false
        waiting.value=false
        showSnackbar(`Mise à jour des prix et stock réussie !`, 'success')
    }
    // 
    async function refreshPrices(etablissement, date) {
        skill.value=0
        waiting.value=true
        showSnackbar(`Mise à jour des prix et stock en cours !`, 'danger')
        const subTypeMapLocal = {
            promo: [...subTypeMap.value.promo],
            collec: [...subTypeMap.value.collec],
            couleur: [...subTypeMap.value.couleur],
            taille: [...subTypeMap.value.taille],
        };

        // On aplatit toutes les références à traiter pour pouvoir les paralléliser proprement
        const allRefs = [];
        for (const marque in store.state.articles) {
            for (const theme in store.state.articles[marque]) {
                for (const ref in store.state.articles[marque][theme]) {
                    allRefs.push(store.state.articles[marque][theme][ref]);
                }
            }
        }
        
        await runWithConcurrency(allRefs, CONCURRENCY, async (reference) => {
            try {
                await refreshPrice(reference, etablissement, date, subTypeMapLocal);
            } catch (error) {
                console.error('Erreur refreshPrice', error);
            }
            try {
                await refreshStock(reference);
            } catch (error) {
                console.error('Erreur refreshStock', error);
            }
            // await refreshPeriodePromo(reference, etablissement)
        });

        // Un seul commit à la fin plutôt qu'à chaque article
        store.commit('setSubTypeMap', subTypeMapLocal);
        // store.state.progressDialog = false
        waiting.value=false
        showSnackbar(`Mise à jour des prix et stock réussie !`, 'success')
    }

    /**
     * Exécute `worker` sur chaque élément de `items`, avec au plus `limit`
     * exécutions simultanées. Évite à la fois le "tout séquentiel" (lent)
     * et le "tout en parallèle" (peut saturer l'API).
     */
    async function runWithConcurrency(items, limit, worker) {
        const queue = [...items];
        // console.log(queue);
        
        const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
            
            
            while (queue.length) {
                skill.value=Math.round(100*((totalCodeArticles.value-queue.length)/totalCodeArticles.value))
                const item = queue.shift();
                await worker(item);
            }
        });
        await Promise.all(runners);
    }

    function getBarCodes(reference) {
        return Object.values(reference)
            .map((entry) => `&barcodes=${encodeURIComponent(entry.codebarre)}`)
            .join('');
    }
    function getBarCodesTheme(theme) {
        let references=''
        for (let ref in theme){
          references=references+Object.values(theme[ref])
            .map((entry) => `&barcodes=${encodeURIComponent(entry.codebarre)}`)
            .join('');
        }
        return references
    }

    async function refreshPrice(reference, etablissement, date, subTypeMapLocal) {
        const referenceCol = reference[Object.keys(reference)[0]];

        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement}/selling-prices/v1?taxExcluded=false&date=${date}${getBarCodes(reference)}`,
            headers: {
                Authorization: `Bearer ${store.state.user.token_y2}`,
                'Content-Type': 'application/json',
            },
        };
        // console.log('config.url:',config.url);
        
        let response;
        try {
            response = await axios.request(config);
        } catch (error) {
            console.error(`refreshPrice: échec de la requête pour ${referenceCol?.reference_y2}`, error);
            return;
        }

        for (const priceInfo of response.data.prices ?? []) {
            const articleBucket = store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]?.[referenceCol.reference_y2];
            const article = articleBucket?.[priceInfo.barcode];

            if (!article) {
                console.warn(`refreshPrice: barcode inconnu localement: ${priceInfo.barcode}`);
                continue;
            }

            const isOnPromo = priceInfo.unitPrice.base !== priceInfo.unitPrice.current;

            const patch = {
                marque: referenceCol.code_marque,
                theme: referenceCol.code_theme,
                reference: referenceCol.reference_y2,
                barcode: priceInfo.barcode,
                vte_euro: priceInfo.unitPrice.base.toFixed(2),
                prix_promo: isOnPromo ? priceInfo.unitPrice.current.toFixed(2) : 0,
                type_promo: isOnPromo ? priceInfo.periodId : '',
            };

            // Mutation Vuex plutôt que modification directe du state
            store.commit('updateArticlePrice', patch);

            if (patch.type_promo && !subTypeMapLocal.promo.includes(patch.type_promo)) {
                subTypeMapLocal.promo.push(patch.type_promo);
            }
            if (article.collection && !subTypeMapLocal.collec.includes(article.collection)) {
                subTypeMapLocal.collec.push(article.collection);
            }
            if (article.code_couleur && !subTypeMapLocal.couleur.includes(article.code_couleur)) {
                subTypeMapLocal.couleur.push(article.code_couleur);
            }
            if (article.taille && !subTypeMapLocal.taille.includes(article.taille)) {
                subTypeMapLocal.taille.push(article.taille);
            }
        }
    }
    async function refreshPriceTheme(reference, etablissement, date, subTypeMapLocal) {
        // console.log();
        
        const referenceCol = reference[Object.keys(reference)[0]];
        const themeCol=store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: `/cegid-api/Y2/98661025_001_PROD/api/stores/${etablissement}/selling-prices/v1?taxExcluded=false&date=${date}${getBarCodesTheme(themeCol)}`,
            headers: {
                Authorization: `Bearer ${store.state.user.token_y2}`,
                'Content-Type': 'application/json',
            },
        };
        // console.log('config.url:',config.url);
        
        let response;
        try {
            response = await axios.request(config);
        } catch (error) {
            console.error(`refreshPrice: échec de la requête pour ${referenceCol?.reference_y2}`, error);
            return;
        }

        for (const priceInfo of response.data.prices ?? []) {
            const articleBucket = store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]?.[referenceCol.reference_y2];
            const article = articleBucket?.[priceInfo.barcode];

            if (!article) {
                // console.warn(`refreshPrice: barcode inconnu localement: ${priceInfo.barcode}`);
                continue;
            }

            const isOnPromo = priceInfo.unitPrice.base !== priceInfo.unitPrice.current;

            const patch = {
                marque: referenceCol.code_marque,
                theme: referenceCol.code_theme,
                reference: referenceCol.reference_y2,
                barcode: priceInfo.barcode,
                vte_euro: priceInfo.unitPrice.base.toFixed(2),
                prix_promo: isOnPromo ? priceInfo.unitPrice.current.toFixed(2) : 0,
                type_promo: isOnPromo ? priceInfo.periodId : '',
            };

            // Mutation Vuex plutôt que modification directe du state
            store.commit('updateArticlePrice', patch);

            if (patch.type_promo && !subTypeMapLocal.promo.includes(patch.type_promo)) {
                subTypeMapLocal.promo.push(patch.type_promo);
            }
            if (article.collection && !subTypeMapLocal.collec.includes(article.collection)) {
                subTypeMapLocal.collec.push(article.collection);
            }
            if (article.code_couleur && !subTypeMapLocal.couleur.includes(article.code_couleur)) {
                subTypeMapLocal.couleur.push(article.code_couleur);
            }
            if (article.taille && !subTypeMapLocal.taille.includes(article.taille)) {
                subTypeMapLocal.taille.push(article.taille);
            }
        }
    }

    async function refreshStock(reference) {
        const referenceCol = reference[Object.keys(reference)[0]];

        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: `/cegid-api/Y2/98661025_001_PROD/api/available-quantities/v1?${getBarCodes(reference).substring(1)}`,
            headers: {
                Authorization: `Bearer ${store.state.user.token_y2}`,
                'Content-Type': 'application/json',
            },
        };

        let response;
        try {
            response = await axios.request(config);
        } catch (error) {
            console.error(`refreshStock: échec de la requête pour ${referenceCol?.reference_y2}`, error);
            return;
        }

        for (const barCode in response.data) {
            // console.log(response.data[barCode]);
            
            const entry = response.data[barCode];
            const articleStock = {};

            for (const storeEntry of entry.stores ?? []) {
                articleStock[storeEntry.id] = storeEntry.physicalQty;
            }

            const articleBucket = store.state.articles?.[referenceCol.code_marque]?.[referenceCol.code_theme]?.[referenceCol.reference_y2];
            if (!articleBucket?.[entry.barcode]) {
                console.warn(`refreshStock: barcode inconnu localement: ${entry.barcode}`);
                continue;
            }

            store.commit('updateArticleStock', {
                marque: referenceCol.code_marque,
                theme: referenceCol.code_theme,
                reference: referenceCol.reference_y2,
                barcode: entry.barcode,
                stock: articleStock,
            });
        }
    }
    const refreshPriceThemeS = async () => {
        try {
            // Récupérer tous les codes-barres depuis l'objet
            const allBarcodes = [...new Set(
                Object.values(props.references)
                    .map(ref => ref.codebarre)
                    .filter(code => code && code.trim() !== '')
            )];
            
            if (allBarcodes.length === 0) {
                console.warn('Aucun code-barres valide à rechercher');
                return;
            }
            
            // Découper en lots de 20
            const chunkSize = 20;
            const barcodeChunks = [];
            for (let i = 0; i < allBarcodes.length; i += chunkSize) {
                barcodeChunks.push(allBarcodes.slice(i, i + chunkSize));
            }
            
            // console.log(`Total: ${allBarcodes.length} codes-barres, ${barcodeChunks.length} requête(s) à effectuer`);
            
            // Exécuter toutes les requêtes en parallèle
            const allResponses = await Promise.all(
                barcodeChunks.map(chunk => 
                    axios.get('/cegid-api/Y2/98661025_001_PROD/api/inventory-quantities/v1', {
                        params: {
                            fields: 'Quantities',
                            barcodes: chunk
                        },
                        headers: {
                            'Authorization': `Bearer ${store.state.user.token_y2}`,
                            'Content-Type': 'application/json'
                        }
                    })
                )
            );
            
            // Fusionner toutes les données reçues
            const mergedData = allResponses.flatMap(response => response.data || []);
            
            if (mergedData.length > 0) {
                productData.value = await groupById(mergedData);
                storeOptions.value = productData.value.stores.map(store => `${store.id}`);
                qteDialog.value = true;
            } else {
                console.info('Aucune donnée trouvée pour ces codes-barres');
            }
            
        } catch (error) {
            console.error('Erreur lors de la récupération des reliquats:', error);
        }
    }

    function setDate(date){
        store.commit('setDate',date) 
    }

    
    onMounted(() => {
        setDate(new Date().toISOString().split('T')[0])
    })

</script>
<style>

</style>