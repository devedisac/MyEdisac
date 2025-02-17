<template>
 <div class="container">
    <div class="raw">
    <div class="col-1">
    </div>
    <div class="col-11">
      <button type="button" class="btn btn-primary" @click="getArticles()">Articles</button>
      <v-progress-linear  v-if="store.state.waiting"  color="antiquewhite" indeterminate></v-progress-linear>
      <!-- <v-overlay   overlay="true" ></v-overlay> -->
      
      <!-- <button type="button" class="btn btn-primary" @click="test()">test</button> -->
        <div v-for="marque in store.state.articles">
          <div v-for="theme in marque">
            <div> {{ theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].MARQUE }} | {{ theme[Object.keys(theme)[0]][Object.keys(theme[Object.keys(theme)[0]])[0]].THEME }} </div> 
            <!-- <div> {{[theme]}} | {{[theme]}}  </div>  -->
            <!-- <hr> -->
            <Theme :theme="theme"></Theme>
            <br>
            <br>
            <!-- <hr> -->
          </div>
        </div>
    </div>
  </div> 
</div> 



<!-- <CodeArticle></CodeArticle> -->
</template>
<script setup>
  import Theme from './Theme.vue';
  import axios from 'axios'
  import {onMounted,computed, ref, inject} from 'vue'
  import store from './store'
// const waiting=ref(false)
const articles =ref(store.state.articles)
const getArticles=()=>{  
  store.commit('updateWaiting')   
    let config = {
    method: 'get',
    url: 'http://192.0.1.138:8090/api/theme'
    };
    return   axios.request(config)
    .then((response) => {
      articles.value =response.data;
      store.commit('addArticles',response.data)  
       console.log(response.data);   
       store.commit('updateWaiting')      
    })
    .catch((error) => {
    console.log(error);
    
    });
}
onMounted(() => {

    // getArticles()
  })


</script>