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
              <th width="40%" > couleur</th>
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
              <td  width="40%" > <span>{{ article.code_couleur }}/{{ article.couleur }}</span><br><span>{{article.codebarre}}</span> </td>
              <td  width="40%"  v-for="el in colTitle " :key="el.lib"> {{ article[el.code] }}</td>
              <td  width="40%"  v-for="el in etabDEPO.etabliss " :key="el" > {{ article.stock[el] }}</td>
              <td></td>
                <td width="40%" v-if="edisacFranceCol"   v-for="el in etabEdiFrNord.etabliss " :key="el"> {{ article.stock[el]?article.stock[el]:0 }}</td> 
                <td width="40%" v-if="edisacFranceCol"   v-for="el in etabEdiPDC.etabliss " :key="el"> {{ article.stock[el]?article.stock[el]:0 }}</td>
                <td></td>
                <td  v-if="edisacBelgiqueCol"   v-for="el in etabEdiBE.etabliss " :key="el"> {{ article.stock[el]?article.stock[el]:0 }}</td>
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
  'col1':{lib:'taille',code:'taille'},
  'col2':{lib:'Prix',code:'vte_euro'},
  'col3':{lib:'Promo',code:'prix_promo'},
  'col4':{lib:'Remise',code:'%'},
  'col5':{lib:'Collection',code:'collection'}})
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
  'col1':{lib:'Nom appel',code:'reference_y2'},
  'col2':{lib:'Ref Fourn',code:'ref_fourn'},
  'col3':{lib:'Désignation',code:'designation'},
  'col4':{lib:'Collection',code:'collection'},
  'col5':{lib:'Depot',code:'0'},
  'col6':{lib:'Mag',code:0},
  'col7':{lib:'Prix',code:'vte_euro'}})
  
  const articles =ref({'1000003019992':{
  reference_y2	: "055-00025012",
  designation	: "Porte-monnaie",
  code_taille	: "",
  code_couleur	: "01",
  taille	: "",
  couleur	: "noir",
  ref_fourn	: "25012",
  code_fourn	: "906183",
  code_marque	: "731",
  marque	: "ETRIER",
  code_theme	: "BASIC",
  theme	: "BASIC",
  codebarre	: "1000003019992",
  ean13_y2	: "",
  pole	: "NOS",
  code_rayon	: "H",
  code_famille	: "H2",
  code_sousfamille	: "H2A",
  code_catdouanie	: "42023100",
  code_paysorigine	: "FRA",
  code_composition	: "11",
  POIDSNET	:0.05999999865889549,
  dimension	: "9*9*2",
  achat_euro	:12.5,
  vte_euro	:35,
  vte_negoce	:0,
  prix_promo	:0,
  type_promo	: "",
  DATE1	: "241220",
  collection	: "E11",
  stock:{DEPO:2,DWEB:3}},
  '1000003019995':{
  reference_y2	: "055-00025012",
  designation	: "Porte-monnaie",
  code_taille	: "",
  code_couleur	: "01",
  taille	: "",
  couleur	: "noir",
  ref_fourn	: "25012",
  code_fourn	: "906183",
  code_marque	: "731",
  marque	: "ETRIER",
  code_theme	: "BASIC",
  theme	: "BASIC",
  codebarre	: "1000003019993",
  ean13_y2	: "",
  pole	: "NOS",
  code_rayon	: "H",
  code_famille	: "H2",
  code_sousfamille	: "H2A",
  code_catdouanie	: "42023100",
  code_paysorigine	: "FRA",
  code_composition	: "11",
  POIDSNET	:0.05999999865889549,
  dimension	: "9*9*2",
  achat_euro	:12.5,
  vte_euro	:35,
  vte_negoce	:0,
  prix_promo	:0,
  type_promo	: "",
  DATE1	: "241220",
  collection	: "E11",
  stock:{DEPO:2,DWEB:2,MN01:1}}})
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