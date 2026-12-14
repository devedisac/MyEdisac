
import ReceptionFripeMag from "@/ReceptionFripeMag.vue";
import Fripe from "@/Fripe.vue";
import NotFound from "@/NotFound.vue";
import Produits from "@/Produits.vue";
import Login from "@/Login.vue";
import ResetPassword from "@/ResetPassword.vue";
import Negoce from "@/NegoceOrder.vue";
import { createRouter, createWebHashHistory ,createWebHistory } from "vue-router";
import ValidationReception from "@/ValidationReception.vue";
import Frep from "@/Frep.vue";
import ImportExcel from "@/ImportExcel.vue";
import ImportText from "@/ImportText.vue";
import Achat from "@/Achat.vue";
import Test from "@/Test.vue";
import Stats from "@/Statistics.vue";
import VirtualTable from '@/components/PivotInfo.vue';
import Crosspoint from "@/components/Crosspoint.vue";
import Statistiques from "@/components/Statistiques.vue";
import Home from "@/components/Home.vue";
import FripeReponse from "@/components/FripeReponse.vue";
import FripeResponsePrime from "@/components/FripeResponsePrime.vue";
import SousFamillesEditor from "@/components/SousFamillesEditor.vue";
import UsersManager from "@/components/UsersManager.vue";
import InventaireScanner from '@/components/InventaireScanner.vue'
import TicketsVente from '@/components/TicketsVente.vue'
import TransfertsBoutique from '@/components/TransfertsBoutique.vue'
import store from "@/store";
import { aAcces, droitDuChemin, pageAccueil } from "@/outils/acces";

const routes=[
  {path:'/' , name: 'login',component : Login},
  {path:'/home' , name: 'home',component : Home},
  {path:'/login' , name: 'login1',component : Login},
  {path:'/reset' , name: 'reset', component : ResetPassword},
  {path:'/edisac' ,name: 'produits', component : Produits},
  {path:'/fripe' , name: 'fripe',component : Fripe},
  {path:'/negoce' , name: 'negoce',component : Negoce},
  {path:'/negoce/:token' , name: 'negoceid', component: Negoce, props: true},
  {path:'/frep' , name: 'frep',component : Frep},
  {path:'/import' , name: 'import',component : ImportExcel},
  {path:'/importxt' , name: 'importxt',component : ImportText},
  {path:'/achat' , name: 'achat',component : Achat},
  {path:'/test' , name: 'test',component : Test},
  {path:'/reception' , name: 'receptionFripeMag',component : ReceptionFripeMag},
  {path:'/validation' ,name: 'validationReception', component : ValidationReception},
  {path:'/crm' ,name: 'Statistics', component : Stats},
  {path:'/table' ,name: 'Table', component : VirtualTable},
  {path:'/crp' ,name: 'Table', component : Crosspoint},
  {path:'/friperesponse' ,name: 'FripeReponse', component : FripeReponse},
  {path:'/friperesponseprime' ,name: 'FripeResponsePrime', component : FripeResponsePrime},
  {path:'/statistiques' ,name: 'Statistiques', component : Statistiques},
  {path:'/classification' ,name: 'Classification', component : SousFamillesEditor},
  {path:'/users' ,name: 'Utilisateurs', component : UsersManager},
  {path:'/inventaire' ,name: 'Inventaire', component : InventaireScanner},
  {path:'/ventes' ,name: 'Ventes', component : TicketsVente},
  {path:'/transferts' ,name: 'Transferts', component : TransfertsBoutique},
  {path: '/:pathMatch(.*)*', name: 'NotFound', component: Login}
]


const router=createRouter({
  history:createWebHashHistory (import.meta.env.BASE_URL),
  routes});

// Accès direct à l'URL d'un onglet non autorisé (table access) : retour à la page d'accueil de l'utilisateur.
// Sans session, rien ne change ici : les pages publiques (liens clients) restent accessibles et l'API refuse le reste.
router.beforeEach((to) => {
  const user = store.state.user
  if (!user?.token) return true
  // Lien fiche client signé (e-mail TVA) : l'API contrôle le jeton et limite l'accès à ce client
  if (to.path === '/crm' && to.query.client_id && to.query.token) return true
  const droit = droitDuChemin(to.path)
  if (aAcces(user, droit)) return true
  const accueil = pageAccueil(user)
  return accueil === to.path ? '/home' : accueil
})

// L'IP n'est plus demandée à api.ipify.org à chaque navigation (service tiers, donnée non utilisée).
// Si elle devient nécessaire, la lire côté serveur (en-tête X-Forwarded-For de nginx).

export default router;