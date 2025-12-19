class OfflineManager {
  constructor() {
    this.db = null
    this.initDatabase()
  }

  async initDatabase() {
    this.db = new Dexie('OfflineDB')
    this.db.version(1).stores({
      requests: '++id, url, method, body, timestamp',
      cache: '++id, key, value, timestamp',
      syncQueue: '++id, action, data, timestamp'
    })
  }

  async queueRequest(request) {
    if (!navigator.onLine) {
      await this.db.requests.add({
        url: request.url,
        method: request.method,
        body: request.body,
        timestamp: Date.now()
      })
      
      // Planifier la synchronisation
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        const registration = await navigator.serviceWorker.ready
        await registration.sync.register('sync-data')
      }
      
      return { queued: true, message: 'Request queued for later sync' }
    }
    return { queued: false }
  }

  async getCachedData(key) {
    const cached = await this.db.cache.get({ key })
    return cached ? cached.value : null
  }

  async cacheData(key, value) {
    await this.db.cache.put({
      key,
      value,
      timestamp: Date.now()
    })
  }
}

export default new OfflineManager()