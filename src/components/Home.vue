<template>
    <div class="container">
        <!-- Aucune alerte (ou recherche impossible) : page d'accueil habituelle -->
        <div v-if="chargement || nbReferences <= 0"  class="center-horizontal" style="margin-top: 2em; text-align: center">
            <h2>Bienvenue {{ store.state.user.name }} !</h2>
            <img src="https://www.edisac.com/images/article_la/adint.png" alt="Image">
            <v-progress-linear v-if="chargement" color="primary" indeterminate></v-progress-linear>
        </div>
        <Produits v-else-if="nbReferences > 0"></Produits>
    </div>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import store from '../store'
import Produits from '../Produits.vue'
import { aAcces } from '../outils/acces'
import { etabPrix } from '../outils/cegid'
import { chercherArticles, chargerArticlesDansStore, rafraichirPrixEtStock, filtrerParAcheteur, aujourdhui } from '../outils/rechercheArticles'

const chargement = ref(false)
const nbReferences = ref(0)
const majEnCours = ref(false)
const progression = ref(0)

// Au montage : articles en alerte (goapi alerte=true) dont store.state.user.name est l'acheteur
async function chargerAlertesAcheteur() {
    const user = store.state.user
    if (!user?.token || !user?.name || !aAcces(user, 'catalog')) return
    chargement.value = true
    try {
        const data = await chercherArticles({ enStock: true, alerte: true, depot: store.state.etablissement })
        const articles = filtrerParAcheteur(data.articles, user.name)
        nbReferences.value = Object.values(articles)
            .reduce((n, themes) => n + Object.values(themes).reduce((m, refs) => m + Object.keys(refs).length, 0), 0)
        if (!nbReferences.value) return
        // Même traitement qu'une recherche de RechercheArticles.vue
        chargerArticlesDansStore(articles, 'produits')
        rafraichirPrixEtStock(etabPrix(store.state.etablissement), store.state.date || aujourdhui(), {
            surDebut: () => { progression.value = 0; majEnCours.value = true },
            surProgression: p => { progression.value = p },
            surFin: () => { majEnCours.value = false },
        })
    } catch (error) {
        console.error('Home, alertes acheteur :', error.response?.status, error.message)
        nbReferences.value = 0
    } finally {
        chargement.value = false
    }
}

onMounted(chargerAlertesAcheteur)
</script>

<style scoped>
.center-horizontal {
    justify-content: center; /* centrage horizontal */
}
</style>
