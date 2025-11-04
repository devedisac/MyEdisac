<template>
  <div class="container">
    <!-- En-tête -->
    <div class="header">
      <h4 class="text-center">{{ frep.title.libelle }}</h4>
      <h4 class="text-center">{{ frep.title.saison }}</h4>
      <h6 class="text-center">{{ frep.title.dateModif }}</h6>
      
      <div class="input-group input-group-sm mb-3">
        <button class="btn btn-outline-secondary search-btn" @click="getCommandeNegoce(numneg)">
          Charger Commande
        </button>
        <input v-model="numneg" class="form-control form-control-sm" type="text" placeholder="Numéro de commande">
      </div>
    </div>

    <!-- Barre de progression -->
    <v-progress-linear v-if="loading" color="primary" indeterminate></v-progress-linear>

    <!-- Panneaux d'expansion -->
    <v-expansion-panels v-model="panel" multiple class="mb-4">
      <v-expansion-panel>
        <v-expansion-panel-title>
          <v-icon icon="mdi-package-variant" class="mr-2"></v-icon>
          Articles ({{ totalArticles }})
        </v-expansion-panel-title>
        <v-expansion-panel-text>
          <!-- Contrôles de recherche -->
          <div class="controls mb-4">
            <v-row>
              <v-col cols="12" md="6">
                <div class="input-group input-group-sm">
                  <button class="btn btn-outline-secondary" @click="loadArticles">
                    <v-icon icon="mdi-magnify" class="mr-1"></v-icon>
                    Rechercher Marque
                  </button>
                  <input v-model="marque" class="form-control form-control-sm" type="text" placeholder="Marque">
                </div>
              </v-col>
              <v-col cols="12" md="6">
                <div class="input-group input-group-sm">
                  <input @change="addDateLivraison($event.target.value)" class="form-control form-control-sm" type="date">
                  <button class="btn btn-outline-info" @click="addDateLivraison('')">
                    <v-icon icon="mdi-plus" class="mr-1"></v-icon>
                    Ajouter Date
                  </button>
                </div>
              </v-col>
            </v-row>
          </div>

          <!-- Liste des articles -->
          <div class="articles-container">
            <div v-if="!hasArticles" class="empty-state text-center py-8">
              <v-icon icon="mdi-package-variant-closed" size="64" color="grey-lighten-1"></v-icon>
              <p class="text-h6 mt-4">Aucun article</p>
              <p class="text-grey">Utilisez le bouton "Ajouter Article" pour commencer</p>
            </div>

            <div v-else v-for="(fabricant, fabricantKey) in frep.articles" :key="fabricantKey" class="fabricant-group">
              <div v-for="(marque, marqueKey) in fabricant" :key="marqueKey" class="marque-group">
                <div v-for="(theme, themeKey) in marque" :key="themeKey" class="theme-group">
                  <!-- En-tête du thème -->
                  <div class="theme-header mb-4">
                    <v-card class="pa-3" color="blue-lighten-5">
                      <v-row align="center">
                        <v-col cols="12" md="6">
                          <div class="d-flex align-center">
                            <v-btn icon variant="text" color="primary" @click="openAddArticleDialog(theme)" size="small">
                              <v-icon>mdi-plus</v-icon>
                            </v-btn>
                            <strong class="ml-2">{{ getThemeName(theme) }}</strong>
                          </div>
                        </v-col>
                        <v-col cols="12" md="6">
                          <v-row dense>
                            <v-col cols="6">
                              
                              <!-- <small>Total HT: <strong>{{ calculateThemeTotal(theme).totalht }} €</strong></small> -->
                            </v-col>
                            <v-col cols="6">
                              <!-- <small>Quantité: <strong>{{ calculateThemeTotal(theme).qte }}</strong></small> -->
                            </v-col>
                          </v-row>
                        </v-col>
                      </v-row>
                    </v-card>
                  </div>
                  
                  <!-- Références -->
                  <div v-for="(refs, refKey) in theme" :key="refKey" class="reference-group mb-6">
                    <v-card variant="outlined">
                      <v-card-text class="pa-0">
                        <!-- En-tête de référence -->
                        <v-table density="compact" class="reference-header">
                          <thead>
                            <tr>
                              <th colspan="2" class="text-left">Référence</th>
                              <th>Rayon</th>
                              <th>S-Famille</th>
                              <th>Collection</th>
                              <th :colspan="dateLivraisons.length + 1">Désignation</th>
                              <th>Tailles AD</th>
                              <th>Tailles Fourn.</th>
                              <th colspan="2">Répartition</th>
                              <th>Fournisseur</th>
                              <th>Composition</th>
                              <th>Désignation Complète</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-for="(ref, refIndex) in refs" :key="refIndex">
                              <td colspan="2" class="reference-cell">
                                <strong>{{ ref.REFERENCE_Y2 }}</strong>
                              </td>
                              <td>
                                <v-select
                                  v-model="ref.CODE_RAYON"
                                  :items="rayonOptions"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                ></v-select>
                              </td>
                              <td>
                                <v-select
                                  v-model="ref.CODE_SOUSFAMILLE"
                                  :items="sousFamilleOptions"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                ></v-select>
                              </td>
                              <td>
                                <v-select
                                  v-model="ref.COLLECTION"
                                  :items="collectionOptions"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                ></v-select>
                              </td>
                              <td :colspan="dateLivraisons.length + 1">
                                <v-text-field
                                  v-model="ref.DESIGNATION"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                ></v-text-field>
                              </td>
                              <td>
                                <v-select
                                  :items="tailleOptions"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                ></v-select>
                              </td>
                              <td>
                                <v-select
                                  :items="tailleOptions"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                ></v-select>
                              </td>
                              <td colspan="2" class="repartition-cell" @click="openRepartitionDialog({ type: 'ref', art: ref })">
                                <div class="repartition-preview">
                                  {{ formatRepartition(ref.REPART) }}
                                </div>
                              </td>
                              <td>{{ ref.CODE_FOURN }}</td>
                              <td>{{ ref.CODE_COMPOSITION }}</td>
                              <td>{{ ref.DESIGNATION }}</td>
                            </tr>
                          </tbody>
                        </v-table>

                        <!-- Détails des articles -->
                        <v-table density="compact" class="articles-table">
                          <thead>
                            <tr>
                              <th rowspan="2" class="image-cell">Image</th>
                              <th :colspan="refs[0]?.TAILLE ? 4 : 3" class="text-center">Couleur/Taille</th>
                              <th class="text-center">Répartition</th>
                              <th v-for="date in dateLivraisons" :key="date" class="text-center date-header">
                                {{ formatDate(date) }}
                              </th>
                              <th class="text-center">Qté</th>
                              <th class="text-center">Achat Devise</th>
                              <th class="text-center">Prix Achat HT</th>
                              <th class="text-center">Remise</th>
                              <th class="text-center">Prix Revient</th>
                              <th class="text-center">Prix Public</th>
                              <th class="text-center">TTC Promo</th>
                              <th class="text-center">Total HT</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-for="(article, articleIndex) in refs" :key="articleIndex">
                              <!-- Image -->
                              <td class="image-cell">
                                <v-img
                                  v-if="article.IMAGENAME"
                                  :src="`https://www.edisac.com/images/article_la/${article.IMAGENAME}`"
                                  width="60"
                                  height="60"
                                  cover
                                  class="article-image"
                                  @click="openImageDialog(`https://www.edisac.com/images/article_la/${article.IMAGENAME}`)"
                                ></v-img>
                                <div v-else class="no-image">
                                  <v-icon icon="mdi-image-off" color="grey"></v-icon>
                                </div>
                              </td>

                              <!-- Couleur/Taille -->
                              <td :colspan="refs[0]?.TAILLE ? 0 : 3" class="color-cell">
                                {{ `${article.CODE_COULEUR}-${article.COULEUR}` }}
                              </td>
                              <td v-if="refs[0]?.TAILLE" class="size-cell">
                                {{ article.TAILLE }}
                              </td>
                              <td v-if="refs[0]?.TAILLE" class="size-cell">
                                {{ article.TAILLE }}
                              </td>

                              <!-- Répartition -->
                              <td class="repartition-cell" @click="openRepartitionDialog({ type: 'color', art: article })">
                                <v-btn variant="text" size="small" color="primary">
                                  <v-icon icon="mdi-chart-bar" size="small"></v-icon>
                                </v-btn>
                              </td>

                              <!-- Dates de livraison -->
                              <td v-for="date in dateLivraisons" :key="date" class="quantity-cell">
                                <!-- <v-text-field
                                  v-model.number="article[date].qte"
                                  type="number"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                  min="0"
                                  :disabled="article[date].export"
                                ></v-text-field> -->
                              </td>

                              <!-- Quantité totale -->
                              <td class="total-quantity">
                                <strong>{{ calculateArticleQuantity(article) }}</strong>
                              </td>

                              <!-- Prix et totaux -->
                              <td class="price-cell">
                                <v-text-field
                                  v-model.number="article.ACHAT_EURO"
                                  type="number"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                  suffix="€"
                                ></v-text-field>
                              </td>
                              <td class="price-cell">
                                <v-text-field
                                  v-model.number="article.ACHAT_EURO"
                                  type="number"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                  suffix="€"
                                ></v-text-field>
                              </td>
                              <td class="price-cell">
                                <v-text-field
                                  v-model.number="article.REMISE"
                                  type="number"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                  suffix="€"
                                ></v-text-field>
                              </td>
                              <td class="price-cell">
                                {{ calculateCostPrice(article) }} €
                              </td>
                              <td class="price-cell">
                                <v-text-field
                                  v-model.number="article.VTE_EURO"
                                  type="number"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                  suffix="€"
                                ></v-text-field>
                              </td>
                              <td class="price-cell">
                                <v-text-field
                                  v-model.number="article.PRIX_PROMO"
                                  type="number"
                                  density="compact"
                                  variant="outlined"
                                  hide-details
                                  suffix="€"
                                ></v-text-field>
                              </td>
                              <td class="price-cell total-cell">
                                <strong>{{ calculateArticleTotal(article) }} €</strong>
                              </td>
                            </tr>
                          </tbody>
                        </v-table>
                      </v-card-text>
                    </v-card>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Résumé de commande -->
          <v-card class="mt-6 summary-card">
            <v-card-text>
              <v-row>
                <v-col cols="12" md="8">
                  <div class="chart-container">
                    <!-- Graphique serait intégré ici -->
                    <div class="placeholder-chart text-center py-8">
                      <v-icon icon="mdi-chart-pie" size="48" color="primary"></v-icon>
                      <p class="mt-2">Graphique de répartition des articles</p>
                    </div>
                  </div>
                </v-col>
                <v-col cols="12" md="4">
                  <v-table density="compact" class="summary-table">
                    <tbody>
                      <tr>
                        <td><strong>Total Quantités:</strong></td>
                        <td class="text-right"></td>
                        <!-- <td class="text-right">{{ totalCommande.qte }}</td> -->
                      </tr>
                      <tr>
                        <td><strong>Total CDE HT:</strong></td>
                        
                        <!-- <td class="text-right">{{ totalCommande.totalht }} €</td> -->
                        <td class="text-right"> €</td>
                      </tr>
                      <tr>
                        <td><strong>Frais de Port:</strong></td>
                        <td class="text-right">
                          <v-text-field
                            v-model.number="frep.fraisPort"
                            type="number"
                            density="compact"
                            variant="outlined"
                            hide-details
                            suffix="€"
                          ></v-text-field>
                        </td>
                      </tr>
                      <tr class="total-row">
                        <td><strong>Total Final:</strong></td>
                        <td class="text-right">
                          <!-- <strong>{{ calculateFinalTotal() }} €</strong> -->
                        </td>
                      </tr>
                    </tbody>
                  </v-table>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>

    <!-- Actions principales -->
    <v-card class="actions-card">
      <v-card-actions class="justify-center">
        <v-btn color="success" size="large" @click="validateCommand" :loading="loading">
          <v-icon icon="mdi-check" class="mr-2"></v-icon>
          Valider la Commande
        </v-btn>
        <v-btn color="warning" size="large" @click="newCommand" class="ml-4">
          <v-icon icon="mdi-plus" class="mr-2"></v-icon>
          Nouvelle Commande
        </v-btn>
        <v-btn color="info" size="large" @click="exportCommand" class="ml-4">
          <v-icon icon="mdi-export" class="mr-2"></v-icon>
          Exporter
        </v-btn>
      </v-card-actions>
    </v-card>

    <!-- Dialogues modaux -->
    <!-- Dialogue d'ajout d'article -->
    <v-dialog v-model="showAddDialog" max-width="800px">
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center">
          <span>Ajouter un Article</span>
          <v-btn icon @click="showAddDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <!-- Contenu du dialogue d'ajout -->
          <div class="pa-4 text-center">
            <v-icon icon="mdi-package-variant-plus" size="64" color="primary"></v-icon>
            <p class="text-h6 mt-4">Fonctionnalité d'ajout d'article</p>
            <p class="text-grey">Interface d'ajout à implémenter</p>
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- Dialogue de répartition -->
    <v-dialog v-model="showRepartitionDialog" max-width="600px">
      <v-card>
        <v-card-title>
          <v-icon icon="mdi-chart-bar" class="mr-2"></v-icon>
          Répartition
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="6" v-for="field in repartitionFields" :key="field.code">
                <v-text-field
                  v-model.number="currentRepartition[field.code]"
                  :label="field.code"
                  type="number"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showRepartitionDialog = false">Annuler</v-btn>
          <v-btn color="primary" @click="saveRepartition">Valider</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Dialogue d'image -->
    <v-dialog v-model="showImageDialog" max-width="600px">
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center">
          <span>Image de l'article</span>
          <v-btn icon @click="showImageDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text class="text-center">
          <v-img :src="currentImage" max-height="400" contain></v-img>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

// États reactifs
const loading = ref(false)
const panel = ref([0])
const numneg = ref('')
const marque = ref('')
const showAddDialog = ref(false)
const showRepartitionDialog = ref(false)
const showImageDialog = ref(false)
const currentRepartition = ref({})
const currentImage = ref('')
const currentArticle = ref(null)

// Données de l'application
const frep = reactive({
  title: {
    libelle: 'BON DE COMMANDE',
    saison: 'SPRING - SUMMER 2026',
    dateModif: new Date().toISOString().split('T')[0]
  },
  articles: {
    // Structure exemple
    'THEME001': {
      'MARQUE001': {
        'REF001': [
          {
            REFERENCE_Y2: 'REF001',
            CODE_COULEUR: '001',
            COULEUR: 'Noir',
            TAILLE: 'M',
            CODE_RAYON: 'H',
            CODE_SOUSFAMILLE: 'H1A',
            COLLECTION: 'E25',
            DESIGNATION: 'Article exemple',
            CODE_FOURN: 'FOURN001',
            CODE_COMPOSITION: '003',
            ACHAT_EURO: 25.50,
            REMISE: 0,
            VTE_EURO: 59.90,
            PRIX_PROMO: 49.90,
            REPART: { MN01: 1, LI02: 2 },
            IMAGENAME: 'image.jpg',
            '20251001': { qte: 10, export: false },
            '20251015': { qte: 5, export: false }
          }
        ]
      }
    }
  },
  fraisPort: 20
})

// Options pour les sélecteurs
const rayonOptions = ref(['H', 'F', 'E'])
const sousFamilleOptions = ref(['H1A', 'H1B', 'F1A', 'F1B'])
const collectionOptions = ref(['E25', 'E26', 'H25', 'H26'])
const tailleOptions = ref(['XS', 'S', 'M', 'L', 'XL'])
const dateLivraisons = ref(['20251001', '20251015'])
const repartitionFields = ref([
  { code: 'MN01' }, { code: 'LI02' }, { code: 'DK03' }, { code: 'FT04' },
  { code: 'RO06' }, { code: 'EN11' }, { code: 'HB21' }, { code: 'AR09' }
])

// Computed properties
const hasArticles = computed(() => {
  return Object.keys(frep.articles).length > 0
})

const totalArticles = computed(() => {
  let count = 0
  Object.values(frep.articles).forEach(fabricant => {
    Object.values(fabricant).forEach(marque => {
      Object.values(marque).forEach(theme => {
        Object.values(theme).forEach(refs => {
          count += refs.length
        })
      })
    })
  })
  return count
})

const totalCommande = computed(() => {
  let totalht = 0
  let qte = 0

  Object.values(frep.articles).forEach(fabricant => {
    Object.values(fabricant).forEach(marque => {
      Object.values(marque).forEach(theme => {
        Object.values(theme).forEach(refs => {
          refs.forEach(article => {
            const quantity = calculateArticleQuantity(article)
            qte += quantity
            totalht += quantity * (article.ACHAT_EURO || 0)
          })
        })
      })
    })
  })

  return {
    totalht: totalht.toFixed(2),
    qte
  }
})

// Méthodes
const loadArticles = async () => {
  if (!marque.value) {
    alert('Veuillez saisir une marque')
    return
  }

  loading.value = true
  try {
    // Simulation de chargement
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Articles chargés pour la marque:', marque.value)
  } catch (error) {
    console.error('Erreur lors du chargement:', error)
  } finally {
    loading.value = false
  }
}

const addDateLivraison = (date) => {
  if (!date) {
    // Ajouter une date par défaut (demain)
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    date = tomorrow.toISOString().split('T')[0].replace(/-/g, '')
  } else {
    date = date.replace(/-/g, '')
  }

  if (!dateLivraisons.value.includes(date)) {
    dateLivraisons.value.push(date)
    
    // Ajouter la date à tous les articles existants
    Object.values(frep.articles).forEach(fabricant => {
      Object.values(fabricant).forEach(marque => {
        Object.values(marque).forEach(theme => {
          Object.values(theme).forEach(refs => {
            refs.forEach(article => {
              if (!article[date]) {
                article[date] = { qte: 0, export: false }
              }
            })
          })
        })
      })
    })
  }
}

const calculateArticleQuantity = (article) => {
  return dateLivraisons.value.reduce((total, date) => {
    return total + (Number(article[date]?.qte) || 0)
  }, 0)
}

const calculateArticleTotal = (article) => {
  const quantity = calculateArticleQuantity(article)
  return (quantity * (article.ACHAT_EURO || 0)).toFixed(2)
}

const calculateCostPrice = (article) => {
  const achat = article.ACHAT_EURO || 0
  const remise = article.REMISE || 0
  return ((1 - remise) * achat).toFixed(2)
}

const calculateThemeTotal = (theme) => {
  let totalht = 0
  let qte = 0

  Object.values(theme).forEach(refs => {
    refs.forEach(article => {
      const quantity = calculateArticleQuantity(article)
      qte += quantity
      totalht += quantity * (article.ACHAT_EURO || 0)
    })
  })

  return {
    totalht: totalht.toFixed(2),
    qte
  }
}

const calculateFinalTotal = () => {
  const totalHT = parseFloat(totalCommande.value.totalht) || 0
  const fraisPort = parseFloat(frep.fraisPort) || 0
  return (totalHT + fraisPort).toFixed(2)
}

const getThemeName = (theme) => {
  const firstRef = Object.values(theme)[0]?.[0]
  return firstRef?.THEME || 'Thème inconnu'
}

const formatDate = (date) => {
  if (date.length === 8) {
    return `${date.substring(6, 8)}/${date.substring(4, 6)}/${date.substring(0, 4)}`
  }
  return date
}

const formatRepartition = (repart) => {
  if (!repart) return ''
  return Object.entries(repart)
    .filter(([_, value]) => value > 0)
    .map(([key, value]) => `${key}:${value}`)
    .join(', ')
}

const openAddArticleDialog = (theme) => {
  currentArticle.value = theme
  showAddDialog.value = true
}

const openRepartitionDialog = (articleData) => {
  currentArticle.value = articleData.art
  currentRepartition.value = { ...articleData.art.REPART }
  showRepartitionDialog.value = true
}

const openImageDialog = (imageUrl) => {
  currentImage.value = imageUrl
  showImageDialog.value = true
}

const saveRepartition = () => {
  if (currentArticle.value) {
    currentArticle.value.REPART = { ...currentRepartition.value }
  }
  showRepartitionDialog.value = false
}

const validateCommand = async () => {
  loading.value = true
  try {
    // Simulation de validation
    await new Promise(resolve => setTimeout(resolve, 1500))
    alert('Commande validée avec succès!')
  } catch (error) {
    alert('Erreur lors de la validation')
  } finally {
    loading.value = false
  }
}

const newCommand = () => {
  if (confirm('Voulez-vous vraiment créer une nouvelle commande ?')) {
    frep.articles = {}
    frep.fraisPort = 0
    dateLivraisons.value = []
  }
}

const exportCommand = () => {
  // Simulation d'export
  console.log('Export des données:', frep.articles)
  alert('Export lancé!')
}

// Initialisation
onMounted(() => {
  console.log('Composant initialisé')
})
</script>

<style scoped>
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f8f9fa;
}

.header {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.search-btn {
  min-width: 150px;
}

.controls {
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.articles-container {
  max-height: 70vh;
  overflow-y: auto;
}

.theme-header {
  border-left: 4px solid #2196F3;
}

.reference-header {
  background-color: #f5f5f5;
}

.reference-header th {
  background-color: #e3f2fd;
  font-weight: 600;
  padding: 8px 4px;
}

.articles-table {
  font-size: 0.875rem;
}

.articles-table th {
  background-color: #f1f8e9;
  font-weight: 500;
  padding: 4px 2px;
}

.articles-table td {
  padding: 4px 2px;
  vertical-align: middle;
}

.image-cell {
  width: 80px;
  text-align: center;
}

.article-image {
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.no-image {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.color-cell, .size-cell {
  font-weight: 500;
}

.quantity-cell {
  width: 80px;
}

.price-cell {
  width: 100px;
}

.total-cell {
  background-color: #e8f5e8;
  font-weight: 600;
}

.repartition-cell {
  cursor: pointer;
  width: 100px;
}

.repartition-cell:hover {
  background-color: #fff3e0;
}

.repartition-preview {
  font-size: 0.75rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 120px;
}

.date-header {
  min-width: 100px;
  font-size: 0.75rem;
}

.summary-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.summary-card :deep(.v-card-text) {
  color: white;
}

.summary-table {
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
}

.summary-table td {
  border-bottom: 1px solid rgba(255,255,255,0.2);
  color: white;
}

.total-row {
  background: rgba(255,255,255,0.2);
}

.actions-card {
  margin-top: 20px;
}

.empty-state {
  background: white;
  border-radius: 8px;
  padding: 40px;
}

.placeholder-chart {
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
  
  .articles-container {
    max-height: none;
    overflow-y: visible;
  }
  
  .reference-header,
  .articles-table {
    font-size: 0.75rem;
  }
  
  .quantity-cell {
    width: 60px;
  }
  
  .price-cell {
    width: 80px;
  }
}

/* Scrollbar personnalisée */
.articles-container::-webkit-scrollbar {
  width: 8px;
}

.articles-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.articles-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

.articles-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>