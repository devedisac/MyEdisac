<template>
  <!-- Bouton visible uniquement sur tablette (iPad, tablette Android…) -->
   <!-- v-if="estTablette" -->
  <!-- <template > -->
  
    <v-icon @click="dialog = true" icon="mdi-barcode-scan" ></v-icon>
    <div class="text-center pa-4">
      <v-dialog v-model="dialog" width="auto">
        <v-card>
          <!-- v-if : la caméra n'est active que lorsque le dialogue est ouvert -->
          <LecteurCodeBarres v-if="dialog" @decode="onDecode" />
        </v-card>
      </v-dialog>

      <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="2500" location="top">
        {{ snackbarMessage }}
      </v-snackbar>
    </div>
  <!-- </template> -->
</template>

<script setup>
import LecteurCodeBarres from './components/LecteurCodeBarresStream.vue'
import axios from 'axios'
import store from './store'
import { ref } from 'vue'
import router from './router'

// Tablette = iPad (y compris iPadOS qui se présente comme un Mac tactile), tablette Android, autres tablettes.
// Les téléphones et les ordinateurs sont exclus.
const estTablette = (() => {
  const ua = navigator.userAgent || ''
  const iPad = /iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const androidTablette = /Android/i.test(ua) && !/Mobile/i.test(ua)
  const autres = /Tablet|PlayBook|Silk|Kindle/i.test(ua)
  return iPad || androidTablette || autres
})()

const dialog = ref(false)
const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('error')

function afficher(message, color = 'error') {
  snackbarMessage.value = message
  snackbarColor.value = color
  snackbar.value = true
}

// Appelé à chaque lecture : un même code rescanné relance bien la recherche
async function onDecode(text) {
  const code = String(text ?? '').trim()
  if (!code) return
  dialog.value = false
  await getArticles(code)
}

async function getArticles(code) {
  store.state.waiting = true
  try {
    const { data } = await axios.get('https://my.edisac.com/goapi/articlesdeep', {
      params: { reference: code },
      headers: { Authorization: `Bearer ${store.state.user.token}` },
    })
    // console.log(data);
    
    if (!data?.articles) {
      
      afficher(`Code ${code} introuvable`, 'warning')
      return
    }
    store.commit('addArticles', data.articles)
    await router.replace({ path: '/edisac' })
  } catch (error) {
    console.error('articlesdeep :', error.response?.status, error.message)
    afficher(`Erreur lors de la recherche du code ${code}`)
  } finally {
    store.state.waiting = false // toujours remis à faux, même en cas d'erreur
  }
}
</script>
