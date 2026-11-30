

import { createApp } from 'vue'
// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import 'material-design-icons-iconfont/dist/material-design-icons.css'
import '@mdi/font/css/materialdesignicons.css'
import store from './store/index'
import Vue3Signature from "vue3-signature"
import VueExcelEditor from 'vue3-excel-editor'
import { VFileUpload } from 'vuetify/labs/VFileUpload'
import { VPie } from 'vuetify/labs/VPie'
import vue3ToPdf from 'vue3-to-pdf'
// import PrimeVue from 'primevue/config';
// import Toast from 'primevue/toast';
// import ToastService from 'primevue/toastservice';
import i18n from './i18n'

import App from './App.vue'
import router  from './router/index'
import axios from 'axios'

// Toutes les routes de l'API demandent désormais un jeton : on l'ajoute aux appels vers l'API Edisac
// qui n'en ont pas (ou qui envoient « Bearer undefined » faute d'utilisateur connecté).
// Cegid Y2 : le navigateur n'a plus de jeton Cegid. Les appels /cegid-api/... passent par le relais
// de l'API Edisac (/api/y2/...), avec le jeton de l'utilisateur.
const PREFIXE_Y2 = '/cegid-api/Y2/98661025_001_PROD/api/'
axios.interceptors.request.use((config) => {
  if (String(config.url || '').startsWith(PREFIXE_Y2)) {
    config.url = 'https://my.edisac.com/api/y2/' + String(config.url).slice(PREFIXE_Y2.length)
    const token = store.state.user && store.state.user.token
    if (typeof config.headers.set === 'function') config.headers.set('Authorization', `Bearer ${token}`)
    else config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

axios.interceptors.request.use((config) => {
  const url = String(config.url || '')
  if (!/^https:\/\/my\.edisac\.com\/(api|goapi)\//.test(url) && !url.startsWith('/api/')) return config
  const headers = config.headers
  const actuel = headers && (typeof headers.get === 'function' ? headers.get('Authorization') : headers.Authorization)
  if (actuel && !/^Bearer\s*(undefined|null)?$/.test(String(actuel))) return config
  const token = store.state.user && store.state.user.token
  if (token) {
    if (typeof headers.set === 'function') headers.set('Authorization', `Bearer ${token}`)
    else headers.Authorization = `Bearer ${token}`
  } else if (actuel) {
    if (typeof headers.delete === 'function') headers.delete('Authorization')
    else delete headers.Authorization
  }
  return config
})

// Session expirée ou invalide : toute réponse 401 de l'API Edisac (Node ou Go) déconnecte l'utilisateur
// et le renvoie à l'écran de connexion. Les API ne répondent 401 que pour un jeton absent, faux, expiré,
// révoqué ou un compte désactivé (403 = connecté mais pas le droit : pas de déconnexion).
// Pages publiques sans compte (lien client, Crosspoint...) : pas d'utilisateur connecté, donc rien à faire.
let deconnexionEnCours = false
axios.interceptors.response.use(
  (reponse) => reponse,
  async (erreur) => {
    const url = String(erreur.config?.url || '')
    const versApiEdisac = /^https:\/\/my\.edisac\.com\/(api|goapi)\//.test(url) || url.startsWith('/api/')
    const connecte = !!(store.state.user && store.state.user.token)
    if (erreur.response?.status === 401 && versApiEdisac && connecte && !deconnexionEnCours) {
      deconnexionEnCours = true
      try {
        store.commit('addUser', {})
        try { sessionStorage.clear() } catch { /* ignoré */ }
        await router.push({ path: '/login', query: { session: 'expiree' } })
      } finally {
        deconnexionEnCours = false
      }
    }
    return Promise.reject(erreur)
  }
)

const vuetify = createVuetify({
  components
  // : {
  //   VPie,
  // }
  ,
  directives,
 
})


const app=createApp(App)

app.use(vuetify)
app.use(store)
app.use(router)
app.use(Vue3Signature)
app.use(VueExcelEditor)
app.use(vue3ToPdf)
app.use(i18n) 
// app.use(PrimeVue);
// app.use(ToastService);
// app.use(Toast);
app.mount('#app')
