import {createStore}  from 'vuex'




 const store= createStore ({
    state(){
        return {
           count:1,
           articles: {},
           stockArticles:{},
           clients:[],
           waiting:false,
           marques:[],
           rayons:[],
           familles:[],
           sousFamilles:[],
           themes:[],
           dialogPrixReprise:false,
           scanBarCode:'',
           countId:0,
           numeroBon:1,
           signature:{exist:false,link:''},
           photoLinks:{exist:false,link:[]},
           articlesFripe:[],
           listeReceptions:[
            { title: 'MN01-1',
              reception:{etablissement:'MN01',numeroBon:1, etat:'encours'},
              client:
                { "tiers":"test001",
                  "firstname":"Marwen",
                  "lastname":"Ben hamada",
                  "email":"marwenbh17@gmail.com",
                  "telephone":"0769406241",
                  "telex":"0769406241",
                  "adesse":"30 Rue Nicolas Joseph Ruyssen",
                  "codePostal":"59190",
                  "ville":"HAZEBROUCK",
                  "pays":"FRA",
                  "sexe":"Mr",
                  "choixReprise":"reprendre"
                },
                articles:[{"pole":"SecondLife","refFourn":"130-C-F1E","nomProduit":"130-C-F1E","marque":"8 - KESSLORDdddd","theme":"03-Cuir","grade":"A-Excellent état","composition":"PTC-Reprise","prixPublicTTC":"130","sousFamille":"F1E-sac à dos","libCouleur":"AA-BLACK","prixAchatHT":"45.5","qteCommande":1,"accessoires":["Bandoulière","Bijoux de sac"],"remarque":"A vérifier ","totalBrut":45.5,"coefBrut":"2.86","totalPVpublic":130,"id":"FRI-000001AA"}]
              
            },
            { title: "HB21-2",
              reception:{etablissement:'HB21',numeroBon:2, etat:'encours'},
              client:
                { "tiers":"test001",
                  "firstname":"Marwen",
                  "lastname":"Ben hamada",
                  "email":"marwenbh17@gmail.com",
                  "telephone":"0769406241",
                  "telex":"0769406241",
                  "adesse":"30 Rue Nicolas Joseph Ruyssen",
                  "codePostal":"59190",
                  "ville":"HAZEBROUCK",
                  "pays":"FRA",
                  "sexe":"Mr",
                  "choixReprise":"reprendre"
                },
                articles:[{"pole":"SecondLife","refFourn":"130-C-F1E","nomProduit":"130-C-F1E","marque":"8 - KESSLORDdddd","theme":"03-Cuir","grade":"A-Excellent état","composition":"PTC-Reprise","prixPublicTTC":"130","sousFamille":"F1E-sac à dos","libCouleur":"AA-BLACK","prixAchatHT":"45.5","qteCommande":1,"accessoires":["Bandoulière","Bijoux de sac"],"remarque":"A vérifier ","totalBrut":45.5,"coefBrut":"2.86","totalPVpublic":130,"id":"FRI-000001AA"}]

            },
            { title: "DK03-3",
              reception:{etablissement:'DK03',numeroBon:3, etat:'Validé'},
              client:
                { "tiers":"test003",
                  "firstname":"Marwen",
                  "lastname":"Ben hamada",
                  "email":"marwenbh17@gmail.com",
                  "telephone":"0769406241",
                  "telex":"0769406241",
                  "adesse":"30 Rue Nicolas Joseph Ruyssen",
                  "codePostal":"59190",
                  "ville":"HAZEBROUCK",
                  "pays":"FRA",
                  "sexe":"Mr",
                  "choixReprise":"reprendre"
                },
                articles:[{"pole":"SecondLife","refFourn":"130-C-F1E","nomProduit":"130-C-F1E","marque":"8 - KESSLORDdddd","theme":"03-Cuir","grade":"A-Excellent état","composition":"PTC-Reprise","prixPublicTTC":"130","sousFamille":"F1E-sac à dos","libCouleur":"AA-BLACK","prixAchatHT":"45.5","qteCommande":1,"accessoires":["Bandoulière","Bijoux de sac"],"remarque":"A vérifier ","totalBrut":45.5,"coefBrut":"2.86","totalPVpublic":130,"id":"FRI-000001AA"}]

            }],
           itemColors:['AA-BLACK',	'AB-BLUE',	'AC-GREY',	'AD-MULTICOLOR',	'AE-WHITE',	'AF-BEIGE',	'AG-TAUPE',	'AH-CAMEL',	'AI-BROWN',	'AJ-RED',	'AK-ORANGE',	'AL-PINK',	'AM-PURPLE']
        }
    },
    mutations: {
        addPhotos(state,payload){
          state.photoLinks.exist=payload.exist
          state.photoLinks.link.push(payload.links)
        },
        addSignature(state,payload){
          state.signature=payload
        },
        updateglobalID(state,payload){
          state.countId=payload
        },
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
        },
        deleteArticles(state){
          state.articlesFripe=[]

        },
        deleteRowArticle(state,payload){
          console.log(payload.id);
          
          state.articlesFripe=state.articlesFripe.filter(el=>el.id!=payload.id)

          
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
        },
        addNumBon(state,payload){
          state.numeroBon=payload
        },
        updateDialogPrixReprise(state,payload){
          state.dialogPrixReprise=payload
        },
        updatephoto(state,payload){
          state.photoLinks.exist=payload
        }

        
      },
    getters:{},
    actions :{}
})
export default store