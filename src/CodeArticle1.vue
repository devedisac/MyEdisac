<template>
  <div class="container">
    <div class="row">
        <div class="col-1">
            Image
        </div>
        <div class="col">
            <table >
            <thead >
              <tr >
                <th width="20%" v-for="el in refCol">{{ el.lib }}</th>
              </tr>
            </thead>
          </table>
        </div>
    </div>
    <div class="row">
        <div class="col-1">
            Image
        </div>
        <div class="col">
          <table >
          <thead >
            <th width="50%"  class="col-1" v-for="el in refCol">
                {{ articles['1000003019992'][el.code] }}
            </th>
          </thead>
          </table>
        </div>
    </div>
    <div class="row">
      <div class="col-1 fs-6" >
            Image
      </div>
      <div class="col fs-6">
        <table >
          <thead >
            <tr >
              <th width="40%" > Couleur</th>
              <th  width="40%" v-for="el in colTitle " :key="el.lib"> {{ el.lib }}</th>
              <th  width="40%" v-for="el in etabDEPO.etabliss " :key="el" @click="masquer(etabDEPO.filliale)"> <a>{{ el }}</a></th>
              <th width="40%"><a href="#" @click="edisacFrance()">France </a> </th>
                <th width="40%" v-if="edisacFranceCol"   v-for="el in etabEdiFrNord.etabliss " :key="el"> {{ el }}</th>
                <th width="40%" v-if="edisacFranceCol"   v-for="el in etabEdiPDC.etabliss " :key="el"> {{ el }}</th>
                <th width="40%"><a href="#" @click="edisacBelgique()">Belgique </a> </th>
                <th width="40%" v-if="edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss " :key="el"> {{ el }}</th>
            </tr>
          </thead>
          <tbody >
            <tr  v-for="article in articles" class="fs-6">
              <td  width="40%" > <span>{{ article.CODE_COULEUR }}/{{ article.COULEUR }}</span><br><span>{{article.CODEBARRE}}</span> </td>
              <td  width="40%"  v-for="el in colTitle " :key="el.lib"> {{ article[el.code] }}</td>
              <td  width="40%"  v-for="el in etabDEPO.etabliss " :key="el" > {{ article.STOCK[el] }}</td>
              <td></td>
                <td width="40%" v-if="edisacFranceCol"   v-for="el in etabEdiFrNord.etabliss " :key="el"> {{ article.STOCK[el]?article.STOCK[el]:0 }}</td> 
                <td width="40%" v-if="edisacFranceCol"   v-for="el in etabEdiPDC.etabliss " :key="el"> {{ article.STOCK[el]?article.STOCK[el]:0 }}</td>
                <td></td>
                <td  v-if="edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss " :key="el"> {{ article.STOCK[el]?article.STOCK[el]:0 }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from 'vue'
const etabDEPO=ref({'filliale':'DEPOT', 'etabliss':['DEPO','DWEB']})
  // const etabAD=ref({'filliale':'AD', 'etabliss':['DEFEC','DEPAD','LITIG','NEGO','PHOTO','RECEP','TRANS']})
  // const etabEtrier= ref({'filliale':'Etrier', 'etabliss':['CA24','VX05','PR25']})
  const etabEdiBE=ref({'filliale':'Edisac Belgique', 'etabliss':['BR08','NP10','GE22','OO10']})
  const etabEdiFrNord=ref({'filliale':'Edisac Nord', 'etabliss':['DK03','MN01','EN11','FT04','LI02','RO06']})
  const etabEdiPDC=ref({'filliale':'Edisac PDC', 'etabliss':['AR09','CO18','HB21']})
  // const etabLc=ref({'filliale':'Lonchamp', 'etabliss':['LO07']})
  const colTitle= ref({
  'col1':{lib:'Taille',code:'TAILLE'},
  'col2':{lib:'Prix',code:'VTE_EURO'},
  'col3':{lib:'Promo',code:'PRIX_PROMO'},
  'col4':{lib:'Remise',code:'%'},
  'col5':{lib:'Collection',code:'COLLECTION'}})
  const marque= ref()
  const edisacFranceCol=ref(false)
  const edisacBelgiqueCol=ref(false)
  const edisacBelgique=()=>{
    edisacBelgiqueCol.value=!edisacBelgiqueCol.value
  }
  const edisacFrance=()=>{
    edisacFranceCol.value=!edisacFranceCol.value
  }
  const refCol=ref({
  'col1':{lib:'Nom appel',code:'REFERENCE_Y2'},
  'col2':{lib:'Ref Fourn',code:'REF_FOURN'},
  'col3':{lib:'Désignation',code:'DESIGNATION'},
  'col4':{lib:'Collection',code:'COLLECTION'},
  'col5':{lib:'Depot',code:'0'},
  'col6':{lib:'Mag',code:0},
  'col7':{lib:'Prix',code:'VTE_EURO'}})
  
  const articles =ref({'1000003019992':{
  REFERENCE_Y2	: "055-00025012",
  DESIGNATION	: "Porte-monnaie",
  CODE_TAILLE	: "",
  CODE_COULEUR	: "01",
  TAILLE	: "",
  COULEUR	: "noir",
  REF_FOURN	: "25012",
  CODE_FOURN	: "906183",
  CODE_MARQUE	: "731",
  MARQUE	: "ETRIER",
  CODE_THEME	: "BASIC",
  THEME	: "BASIC",
  CODEBARRE	: "1000003019992",
  EAN13_Y2	: "",
  POLE	: "NOS",
  CODE_RAYON	: "H",
  CODE_FAMILLE	: "H2",
  CODE_SOUSFAMILLE	: "H2A",
  CODE_CATDOUANIE	: "42023100",
  CODE_PAYSORIGINE	: "FRA",
  CODE_COMPOSITION	: "11",
  POIDSNET	:0.05999999865889549,
  DIMENSION	: "9*9*2",
  ACHAT_EURO	:12.5,
  VTE_EURO	:35,
  VTE_NEGOCE	:0,
  PRIX_PROMO	:0,
  TYPE_PROMO	: "",
  DATE1	: "241220",
  COLLECTION	: "E11",
  STOCK:{DEPO:2,DWEB:3}},
  '1000003019995':{
  REFERENCE_Y2	: "055-00025012",
  DESIGNATION	: "Porte-monnaie",
  CODE_TAILLE	: "",
  CODE_COULEUR	: "01",
  TAILLE	: "",
  COULEUR	: "noir",
  REF_FOURN	: "25012",
  CODE_FOURN	: "906183",
  CODE_MARQUE	: "731",
  MARQUE	: "ETRIER",
  CODE_THEME	: "BASIC",
  THEME	: "BASIC",
  CODEBARRE	: "1000003019993",
  EAN13_Y2	: "",
  POLE	: "NOS",
  CODE_RAYON	: "H",
  CODE_FAMILLE	: "H2",
  CODE_SOUSFAMILLE	: "H2A",
  CODE_CATDOUANIE	: "42023100",
  CODE_PAYSORIGINE	: "FRA",
  CODE_COMPOSITION	: "11",
  POIDSNET	:0.05999999865889549,
  DIMENSION	: "9*9*2",
  ACHAT_EURO	:12.5,
  VTE_EURO	:35,
  VTE_NEGOCE	:0,
  PRIX_PROMO	:0,
  TYPE_PROMO	: "",
  DATE1	: "241220",
  COLLECTION	: "E11",
  STOCK:{DEPO:2,DWEB:2,MN01:1}}})
</script>
<style>
td{
    border-right: solid 1px;
    border-bottom: solid 1px;
    text-align: center
  }
th{
    border-right: solid 1px;
    border-bottom: solid 1px;
    text-align: center
  }
tbody{
    border : solid 1px
  }
div{
    border : solid 1px
}
</style>