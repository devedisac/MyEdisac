<template>
  <v-card class="mx-auto" max-width="300">
    <v-list 
      :items="items"
      item-title="title"
      item-value="title"
    ></v-list>
  </v-card> 
</template>
<script setup>
import { ref } from 'vue';
import store from './store';
// let items=ref([
//         {
//           title: 'Item #1',
//           value: 1,
//         },
//         {
//           title: 'Item #2',
//           value: 2,
//         },
//         {
//           title: 'Item #3',
//           value: 3,
//         },
//       ])

let items=store.state.listeReceptions
// console.log(store.state.listeReceptions);



</script>