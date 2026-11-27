<template>
  <v-container class="d-flex justify-center align-center fill-height">
    <v-sheet :elevation="10" width="400" rounded>
      <div class="d-flex justify-center pa-4">
        <img
          src="https://www.edisac.com/images/article_la/adint.png"
          alt="Logo Edisac"
          style="max-width: 100%; height: auto"
        />
      </div>

      <v-divider />

      <v-card-text>
        <div class="text-subtitle-1 mb-4">Nouveau mot de passe</div>

        <v-alert v-if="!token" type="error" variant="tonal">
          Lien invalide : demandez un nouveau lien depuis la page de connexion.
        </v-alert>

        <v-alert v-else-if="termine" type="success" variant="tonal">
          Mot de passe modifié. Vous pouvez vous connecter.
        </v-alert>

        <v-form v-else @submit.prevent="valider">
          <v-text-field
            v-model="password"
            variant="outlined"
            label="Nouveau mot de passe"
            :type="showPwd ? 'text' : 'password'"
            :append-inner-icon="showPwd ? 'mdi-eye-off' : 'mdi-eye'"
            autocomplete="new-password"
            hint="8 caractères minimum"
            persistent-hint
            @click:append-inner="showPwd = !showPwd"
          />
          <v-text-field
            v-model="confirmation"
            class="mt-3"
            variant="outlined"
            label="Confirmer le mot de passe"
            :type="showPwd ? 'text' : 'password'"
            autocomplete="new-password"
          />
          <v-alert v-if="message" type="error" variant="tonal" class="mt-2">{{ message }}</v-alert>
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn v-if="termine || !token" color="#008080" @click="router.replace('/login')">Connexion</v-btn>
        <v-btn v-else color="#008080" :loading="loading" @click="valider">Enregistrer</v-btn>
      </v-card-actions>
    </v-sheet>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import router from './router'

// Page ouverte depuis le lien reçu par e-mail : https://my.edisac.com/#/reset?token=…
const route = useRoute()
const token = String(route.query.token || '')

const password = ref('')
const confirmation = ref('')
const showPwd = ref(false)
const loading = ref(false)
const message = ref('')
const termine = ref(false)

const valider = async () => {
  message.value = ''
  if (password.value.length < 8) {
    message.value = 'Le mot de passe doit contenir au moins 8 caractères'
    return
  }
  if (password.value !== confirmation.value) {
    message.value = 'Les deux mots de passe sont différents'
    return
  }
  loading.value = true
  try {
    await axios.post('https://my.edisac.com/api/mdp/reset', { token, password: password.value })
    termine.value = true
  } catch (err) {
    message.value = err.response?.data?.message || 'Erreur, réessayez plus tard'
  } finally {
    loading.value = false
  }
}
</script>
