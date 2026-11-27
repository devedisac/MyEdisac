<template>
  <div v-if="!isOnline" class="offline-banner">
    <div class="offline-content">
      <span>⚠️ Mode hors ligne actif</span>
      <span v-if="queuedRequests > 0">
        {{ queuedRequests }} requête(s) en attente
      </span>
      <button @click="retrySync" v-if="queuedRequests > 0">
        Synchroniser
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import OfflineManager from '@/utils/offlineManager'
import store from '@/store/index'

const isOnline = ref(navigator.onLine)
const queuedRequests = ref(0)

const updateOnlineStatus = () => {
  isOnline.value = navigator.onLine
  if (isOnline.value) {
    syncPendingRequests()
  }
}

const syncPendingRequests = async () => {
  const requests = await OfflineManager.getPendingRequests()
  queuedRequests.value = requests.length
  
  if (requests.length > 0 && isOnline.value) {
    try {
      const response = await fetch('/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${store.state.user.token}`
        },
        body: JSON.stringify({ requests })
      })
      
      const result = await response.json()
      if (result.success) {
        await OfflineManager.clearPendingRequests(result.results)
        queuedRequests.value = 0
      }
    } catch (error) {
      console.error('Sync failed:', error)
    }
  }
}

const retrySync = () => {
  if (isOnline.value) {
    syncPendingRequests()
  }
}

onMounted(() => {
  window.addEventListener('online', updateOnlineStatus)
  window.addEventListener('offline', updateOnlineStatus)
  
  // Vérifier les requêtes en attente
  syncPendingRequests()
  
  // Vérifier périodiquement
  setInterval(syncPendingRequests, 30000)
})

onUnmounted(() => {
  window.removeEventListener('online', updateOnlineStatus)
  window.removeEventListener('offline', updateOnlineStatus)
})
</script>

<style scoped>
.offline-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #ff9800;
  color: white;
  padding: 10px;
  text-align: center;
  z-index: 9999;
}

.offline-content {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

button {
  background: white;
  color: #ff9800;
  border: none;
  padding: 5px 15px;
  border-radius: 4px;
  cursor: pointer;
}
</style>