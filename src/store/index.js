// import prixAchatHT from '@/prixAchatHT.vue'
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
           dialogprixAchatHT:false,
           scanBarCode:'',
           countId:0,
           cab:0,
           numeroBon:1,
           signature:{exist:false,link:''},
           photoLinks:{exist:false,link:[],id:[]},
           articlesFripe:[],
           listeReceptions:[],
           codeFournisseur:{updated:false,code:'951263'},
           user:{},
           isChangedCol:{ficheArticle:false,prixBase:false,promo:false,repart:false},
           itemColors:['AA-BLACK',	'AB-BLUE',	'AC-GREY',	'AD-MULTICOLOR',	'AE-WHITE',	'AF-BEIGE',	'AG-TAUPE',	'AH-CAMEL',	'AI-BROWN',	'AJ-RED',	'AK-ORANGE',	'AL-PINK',	'AM-PURPLE',	'AN-GREEN',	'AO-YELLOW'],
            // itemColors:[{title:'AA-BLACK',color:'black'},	{title:'AB-BLUE',color:'blue'},{title:'AC-GREY',color:'grey'}]
           component:''
        }
    },
    mutations: {
        updateCodeFournisseur(state,payload){
          state.codeFournisseur={updated:!state.codeFournisseur.updated,code:payload}
        },
        updateComponent(state,payload){
          state.component=payload
        },
        updateIsChangedCol(state,payload){
          state.isChangedCol[payload.key]=payload.value
        },
        updateCAB(state,payload){
          state.cab=payload
        },
        addPhotos(state,payload){
          state.photoLinks.exist=payload.exist
          state.photoLinks.link.push(payload.links)
          state.photoLinks.id.push(payload.id)
        },
        deletePhotos(state,payload){
          state.photoLinks=payload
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
          state.articlesFripe=state.articlesFripe.filter(el=>el.id!=payload.id)
        },
        editRowArticle(state,payload){
          
          for(let item in state.articlesFripe){
            if(state.articlesFripe[item].id==payload.id){
              state.articlesFripe[item][payload.champs]=payload.value
              state.articlesFripe[item].id=state.articlesFripe[item].id.substring(0,10)+state.articlesFripe[item].libCouleur.substring(0,2)
              state.articlesFripe[item].refFourn=state.articlesFripe[item].prixPublicTTC+state.articlesFripe[item].refFourn.substring(state.articlesFripe[item].refFourn.length-5)
              state.articlesFripe[item].nomProduit=state.articlesFripe[item].refFourn
              state.articlesFripe[item].totalBrut=state.articlesFripe[item].qteCommande*state.articlesFripe[item].prixAchatHT,
              state.articlesFripe[item].coefBrut=state.articlesFripe[item].prixAchatHT&&state.articlesFripe[item].prixPublicTTC?Number(state.articlesFripe[item].prixPublicTTC/state.articlesFripe[item].prixAchatHT).toFixed(2):0,
              state.articlesFripe[item].totalPVpublic=state.articlesFripe[item].qteCommande&&state.articlesFripe[item].prixPublicTTC?state.articlesFripe[item].qteCommande*state.articlesFripe[item].prixPublicTTC:0
              console.log(state.articlesFripe[item]);
            }
          }
          
        },
        editRowArticleFripe(state,payload){
          for(let item in state.articlesFripe){
            if(state.articlesFripe[item].id==payload.oldId){
              state.articlesFripe[item]=payload
            }
          }
        },
        editRowArticleReception(state,payload){
          for(let reception in state.listeReceptions){
            if(state.listeReceptions[reception].title==payload.title){
              for(let article in state.listeReceptions[reception].articles){
                if(state.listeReceptions[reception].articles[article].id==payload.id){
                  if(payload.champs=='prixPublicTTC'){
                    state.listeReceptions[reception].articles[article].prixPublicTTC=payload.value
                    state.listeReceptions[reception].articles[article].prixAchatHT=(payload.value/1.8).toFixed(1)
                  }else if(payload.champs=='grade'){
                    switch (payload.value){
                      case "A":   state.listeReceptions[reception].articles[article].prixAchatHT= Number(state.listeReceptions[reception].articles[article].prixAchatOrigine*0.35).toFixed(1);
                        state.listeReceptions[reception].articles[article].grade='A-Excellent état'
                      break
                      case "B":  state.listeReceptions[reception].articles[article].prixAchatHT= Number(state.listeReceptions[reception].articles[article].prixAchatOrigine*0.30).toFixed(1)
                        state.listeReceptions[reception].articles[article].grade='B-très bon état'
                      break
                      case "C": state.listeReceptions[reception].articles[article].prixAchatHT= Number(state.listeReceptions[reception].articles[article].prixAchatOrigine*0.25).toFixed(1)
                        state.listeReceptions[reception].articles[article].grade='C-Bon état'
                      break 
                    }
                    state.listeReceptions[reception].articles[article].prixPublicTTC=(1.8*state.listeReceptions[reception].articles[article].prixAchatHT).toFixed(1)
                  }
                  state.listeReceptions[reception].articles[article].totalBrut=state.listeReceptions[reception].articles[article].prixAchatHT*state.listeReceptions[reception].articles[article].qteCommande
                }
              }
            }
          }
        },
        terminerReception(state,payload){
          for(let reception in state.listeReceptions){
            if(state.listeReceptions[reception].title==payload.title){
              state.listeReceptions[reception]={...state.listeReceptions[reception],termine:'true'}
            }
          }
        }
        ,
        addClient(state,payload){
          state.clients=payload
        },
        addNumBon(state,payload){
          state.numeroBon=payload
        },
        updateDialogprixAchatHT(state,payload){
          state.dialogprixAchatHT=payload
        },
        updatephoto(state,payload){
          state.photoLinks.exist=payload
        },
        addListeReceptions(state,payload){
          state.listeReceptions=payload
        },
        deletePhoto(state,payload){
          state.photoLinks.id=state.photoLinks.id.filter(el=>el!=payload)
        },
        addUser(state,payload){
          state.user=payload
        },
        addReception(state,payload){
          state.articlesFripe=payload
        },
        deletePromo(state,payload){
          for (let art in state.articles[payload.marque][payload.theme][payload.reference]){
            state.articles[payload.marque][payload.theme][payload.reference][art].TYPE_PROMO=''
            state.articles[payload.marque][payload.theme][payload.reference][art].PRIX_PROMO=''
          }
        }
      },
    getters:{},
    actions :{}
})
export default store