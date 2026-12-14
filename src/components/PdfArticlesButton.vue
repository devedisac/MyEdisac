<template>
  <v-btn
    density="compact"
    color="red-darken-1"
    title="Imprimer les articles en PDF"
    :loading="enCours"
    :disabled="enCours || !hasData"
    @click="genererPdf"
  >
    <v-icon icon="mdi-file-pdf-box"></v-icon>
  </v-btn>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'
import store from '@/store'

const API = 'https://my.edisac.com/api'

const emit = defineEmits(['erreur', 'succes'])
const enCours = ref(false)

const hasData = computed(() =>
  !!store.state.articles && Object.keys(store.state.articles).length > 0,
)

function nomFichier(res) {
  // Nom proposé par le serveur (Content-Disposition), sinon nom par défaut
  const entete = res.headers?.['content-disposition'] || ''
  const m = /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i.exec(entete)
  const nom = m && decodeURIComponent(m[1] || m[2])
  return nom || `articles_${new Date().toISOString().slice(0, 10)}.pdf`
}

async function genererPdf() {
  if (enCours.value || !hasData.value) return
  enCours.value = true

  try {
    const res = await axios.post(
      `${API}/pdf_articles`,
      {
        articles: store.state.articles,
        imprime_par: store.state.user?.name || 'Marwen Ben Hamada',
      },
      { responseType: 'blob' },
    )

    // Téléchargement direct : lien temporaire cliqué par programme
    const url = URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
    const lien = document.createElement('a')
    lien.href = url
    lien.download = nomFichier(res)
    document.body.appendChild(lien)
    lien.click()
    lien.remove()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    emit('succes')
  } catch (error) {
    // Réponse demandée en blob : le message JSON du serveur ({ message }) est à relire comme texte
    const donnees = error.response?.data
    if (donnees instanceof Blob) {
      try {
        const message = JSON.parse(await donnees.text())?.message
        if (message) error.message = message
      } catch (_) { /* réponse non JSON : message axios conservé */ }
    }
    console.error('pdf_articles :', error.response?.status, error.message)
    emit('erreur', error)
  } finally {
    enCours.value = false
  }
}
</script>
