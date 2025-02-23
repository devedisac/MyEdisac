import {createStore}  from 'vuex'




 const store= createStore ({
    state(){
        return {
           count:1,
           articles: {},
           stockArticles:{},
           waiting:false,
           marques:[],
           rayons:[],
           familles:[],
           sousFamilles:[],
           themes:[],
           scanBarCode:'',
           countId:0,
           articlesFripe:[{id:'FRI-00000001',refFourn:'30-C-F1', nomProduit:'30-C-F1',
              marque:  'GUESS',  theme:  'FRIPE', composition:  'CUIR',  prixPublicTTC:  '30',  sousFamille:  'SAC BANDOULIERE', libCouleur:  'BLACK', prixAchatHT:  '7', qteCommande:  '1',  poidnet:  '', dimensions:  '', litrage:  '',  codeFournisseur:  '',  remarque:  '',  totalBrut:  '7',  coefBrut:  '4.28',  totalPVpublic:  '30'   
            },
            {id:'FRI-00000002',refFourn:'30-C-F1', nomProduit:'30-S-F2',
              marque:  'OTHER',  theme:  'FRIPE',  composition:  'SYNTHETIQUE',  prixPublicTTC:  '10',  sousFamille:  'SAC PORTE EPAULE',  libCouleur:  'GREEN',  prixAchatHT:  '7',  qteCommande:  '1',  poidnet:  '',  dimensions:  '',  litrage:  '',  codeFournisseur:  '',  remarque:  '',  totalBrut:  '7',  coefBrut:  '1.42', totalPVpublic:  '10'
              }],
              clients:[{
                'T_TIERS':'WEB00000001557495',	'T_LIBELLE':'LAUWERS',	'T_PRENOM':'Pascale',	'T_ETABLISSEMENT':'WEDI',	'T_EMAIL':'PASCALE.LAUWERS@VMBUILDINGSOLUTIONS.CO',	'T_TELEPHONE':'076940',	'T_TELEX':'07694062',   'T_ADRESSE1':'Kapitteldreef',	'T_CODEPOSTAL':'9830',	'T_VILLE':'SINT MARTENS LATEM',	'T_PAYS':'BEL'
                },
                {
                'T_TIERS':'WEB0000000155230',	'T_LIBELLE':'LAUdbWERS',	'T_PRENOM':'Passscale',	'T_ETABLISSEMENT':'MN01',	'T_EMAIL':'PASCALE.LAUWERS@VMBUILDINGSOLUTIONS.CO',	'T_TELEPHONE':'076940',	'T_TELEX':'07694062',   'T_ADRESSE1':'Kapitteldreef',	'T_CODEPOSTAL':'9830',	'T_VILLE':'SINT MARTENS LATEM',	'T_PAYS':'BEL'
            }
            ]
            }
    },
    mutations: {
        updateBarCode(state,payload){
          state.scanBarCode=payload
        },
        updateWaiting(state){
          state.waiting=!state.waiting
        },
        increment (state) {
          state.count++
        },
        addArticles (state,payload){
          state.articles=payload
        },
        stockArticles(state,payload){
          state.stockArticles=payload},
        updateCollection (state,payload){
             state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].COLLECTION=payload.collection.newcol
        },
        updateCollectionColor (state,payload){

          state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].COLLECTION=payload.collection.newcol
        },
        updatePrix (state,payload){
          state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].VTE_EURO=payload.prix.newPrix
          if(payload.prix.newRemise){
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].PRIX_PROMO=payload.prix.newPrix*(1-payload.prix.newRemise.split('%')[0]/100)
          }
          
        },
        updatePromo (state,payload){
          if (payload.prix.newPrix.match(/%/)) {
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].PRIX_PROMO=Number(state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].VTE_EURO*(1-payload.prix.newPrix.split('%')[0]/100)).toFixed(1)
          }else{
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].PRIX_PROMO=payload.prix.newPrix
          }
        },
        addTypePromo (state,payload){
          if (payload.prix.newType!='') {
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].TYPE_PROMO=payload.prix.newType
          }else if(payload.prix.newType=='') {
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].TYPE_PROMO=''
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].PRIX_PROMO=''
          }
        },
        updateRepart (state,payload){
          if (payload.repart.newRepart!='') {
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key].REPART[payload.repart.mag]=payload.repart.newRepart
          }
        },
        updateReference (state,payload){
          if (payload.data.value!='') {
            state.articles[payload.referenceCol.CODE_MARQUE][payload.referenceCol.CODE_THEME][payload.referenceCol.REFERENCE_Y2][payload.key][payload.data.champs]=payload.data.value
          }
        },
        addMarques(state,payload){
          state.marques=payload
        },
        addRayons(state,payload){
          state.rayons=payload
        },
        addFamilles(state,payload){
          state.familles=payload
        },
        addSousFamilles(state,payload){
          state.sousFamilles=payload
        },
        addThemes(state,payload){
          state.themes=payload
        },
        addRowArticle(state,payload){
          state.articlesFripe.push(payload)
          console.log(state.articlesFripe);
          
        },
        deleteRowArticle(state,payload){
          console.log(payload.id);
          
          state.articlesFripe=state.articlesFripe.filter(el=>el.id!=payload.id)
          console.log('supprimé',state.articlesFripe);
          
        },
        editRowArticle(state,payload){
          for(let item in state.articlesFripe){
            if(state.articlesFripe[item].id==payload.id){
              state.articlesFripe[item][payload.champs]=payload.value
              console.log(state.articlesFripe[item]);
              
            }
          }
          
        },
        addClient(state,payload){
          state.clients=payload
        }
      },
    getters:{},
    actions :{}
})
export default store