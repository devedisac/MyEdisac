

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

import App from './App.vue'
import router  from './router/index'


const vuetify = createVuetify({
  components,
  directives,
 
})


const app=createApp(App)

app.use(vuetify)
app.use(store)
app.use(router)
app.use(Vue3Signature)
app.use(VueExcelEditor)
app.mount('#app')
