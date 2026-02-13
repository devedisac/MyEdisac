<template>
    <div class="text-center pa-4">
    

    <v-dialog
      v-model="dialog"
      width="auto"
    >
      <v-card
        max-width="400"
        prepend-icon="mdi-update"
        text="Your application will relaunch automatically after the update is complete."
        title="Update in progress"
      >
        <template v-slot:actions>
          <v-btn
            class="ms-auto"
            text="Ok"
            @click="store.commit('UpdateDialogPrixReprise',false)"
          ></v-btn>
        </template>
      </v-card>
    </v-dialog>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import store from './store';
let dialog=computed(()=>{
    //console.log('fait');
    
    //console.log(store.state.dialogPrixReprise);
    
    return store.state.dialogPrixReprise
})

 
</script>