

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
import {registerLicense} from '@syncfusion/ej2-base'
// import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
// import { mdiAccount } from '@mdi/js'

// Components
import App from './App.vue'
// import { createRouter,createWebHistory } from 'vue-router'
import router  from './router/index'


const vuetify = createVuetify({
  components,
  directives,
  // icons: {
  //   defaultSet: 'mdi',
  //   aliases: {
  //     ...aliases,
  //     account: mdiAccount,
  //   },
  //   sets: {
  //     mdi,
  //   },
  // },
})
// const router= createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes ,
// })

const app=createApp(App)

app.use(vuetify)
app.use(store)
app.use(router)
app.mount('#app')
