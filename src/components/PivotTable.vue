<template>
  <div class="pivot-table-container">
    <!-- Configuration -->
    <PivotConfig 
      v-model:rows="config.rows"
      v-model:columns="config.columns"
      v-model:values="config.values"
      :available-fields="availableFields"
      @update="refreshPivot"
    />
    
    <!-- Filtres -->
    <PivotFilters 
      v-model:filters="config.filters"
      :available-fields="availableFields"
      @filter="refreshPivot"
    />
    
    <!-- Tableau croisé -->
    <div class="pivot-table-wrapper" v-if="pivotData.length > 0">
      <table class="pivot-table">
        <thead>
          <!-- En-tête des colonnes -->
          <tr>
            <th :rowspan="rowFieldsCount + 1" v-if="hasRowFields">Mesures</th>
            <th 
              v-for="colHeader in columnHeaders" 
              :key="colHeader.key"
              :colspan="colHeader.span"
              class="column-header"
            >
              {{ colHeader.label }}
            </th>
            <th v-if="hasRowFields">Total</th>
          </tr>
          
          <!-- Sous-en-têtes pour hiérarchie de colonnes -->
          <tr v-for="level in columnLevels" :key="level">
            <th 
              v-for="item in getColumnLevel(level)" 
              :key="item.key"
              class="sub-header"
            >
              {{ item.label }}
            </th>
          </tr>
        </thead>
        
        <tbody>
          <!-- Lignes de données -->
          <template v-for="rowGroup in rowGroups" :key="rowGroup.key">
            <tr v-if="rowGroup.isGroup">
              <td :colspan="colspanForRowGroup" class="row-group-header">
                {{ rowGroup.label }}
              </td>
            </tr>
            <tr v-else>
              <!-- Cellules de ligne -->
              <td 
                v-for="cell in rowGroup.cells" 
                :key="cell.key"
                :class="['pivot-cell', cell.isTotal ? 'total-cell' : '']"
              >
                {{ formatValue(cell.value, cell.measure) }}
              </td>
            </tr>
          </template>
          
          <!-- Ligne Totale -->
          <tr v-if="hasTotals" class="total-row">
            <td>Total</td>
            <td 
              v-for="total in columnTotals" 
              :key="total.key"
              class="total-cell"
            >
              {{ formatValue(total.value, total.measure) }}
            </td>
            <td class="grand-total">
              {{ formatValue(grandTotal, config.values[0]) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Aucune donnée -->
    <div v-else class="no-data">
      Aucune donnée à afficher. Configurez le tableau croisé.
    </div>
    
    <!-- Export -->
    <div class="export-actions">
      <button @click="exportToCSV" class="btn-export">
        📥 Exporter CSV
      </button>
      <button @click="exportToExcel" class="btn-export">
        📊 Exporter Excel
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PivotConfig from './PivotConfig.vue'
import PivotFilters from './PivotFilters.vue'
import { usePivotTable } from '../composables/usePivotTable'

// Props
const props = defineProps({
  data: {
    type: Array,
    required: true,
    default: () => []
  },
  availableFields: {
    type: Array,
    required: true,
    default: () => []
  }
})

// Configuration initiale
const defaultConfig = {
  rows: [],
  columns: [],
  values: [],
  filters: {},
  aggregations: {
    sum: true,
    avg: false,
    count: false
  }
}

const config = ref({ ...defaultConfig })

// Utilisation du composable
const {
  pivotData,
  columnHeaders,
  rowGroups,
  columnTotals,
  grandTotal,
  refreshPivot,
  exportToCSV,
  exportToExcel
} = usePivotTable(props.data, config)

// Computed
const hasRowFields = computed(() => config.value.rows.length > 0)
const hasColumnFields = computed(() => config.value.columns.length > 0)
const hasValueFields = computed(() => config.value.values.length > 0)
const hasTotals = computed(() => hasRowFields.value || hasColumnFields.value)

const rowFieldsCount = computed(() => config.value.rows.length)
const columnLevels = computed(() => config.value.columns.length)

const colspanForRowGroup = computed(() => {
  return columnHeaders.value.length + (hasRowFields.value ? 2 : 1)
})

// Méthodes
const formatValue = (value, measure) => {
  if (value === null || value === undefined) return '-'
  
  // Formatage selon le type de mesure
  const field = props.availableFields.find(f => f.name === measure)
  if (field?.type === 'currency') {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(value)
  }
  
  if (field?.type === 'number') {
    return new Intl.NumberFormat('fr-FR').format(value)
  }
  
  if (field?.type === 'percentage') {
    return `${(value * 100).toFixed(2)}%`
  }
  
  return value
}

const getColumnLevel = (level) => {
  // Implémentation pour les sous-en-têtes hiérarchiques
  return []
}

// Initialisation
onMounted(() => {
  if (props.availableFields.length > 0) {
    // Configuration par défaut
    config.value.values = props.availableFields
      .filter(f => f.type === 'number' || f.type === 'currency')
      .slice(0, 2)
      .map(f => f.name)
    
    config.value.rows = props.availableFields
      .filter(f => f.type === 'string' || f.type === 'category')
      .slice(0, 1)
      .map(f => f.name)
    
    refreshPivot()
  }
})
</script>

<style scoped>
.pivot-table-container {
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.pivot-table-wrapper {
  overflow-x: auto;
  margin: 20px 0;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.pivot-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.pivot-table th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  padding: 12px 16px;
  text-align: center;
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  position: sticky;
  top: 0;
  z-index: 10;
}

.pivot-table th:last-child {
  border-right: none;
}

.pivot-table td {
  padding: 10px 16px;
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
}

.pivot-table tr:nth-child(even) {
  background-color: #f8f9fa;
}

.pivot-table tr:hover {
  background-color: #e3f2fd;
}

.column-header {
  background-color: #4a6fa5 !important;
}

.sub-header {
  background-color: #6b8cbc !important;
}

.row-group-header {
  background-color: #f0f4f8;
  font-weight: bold;
  color: #2c3e50;
}

.total-cell {
  background-color: #e8f5e9 !important;
  font-weight: bold;
  color: #1b5e20;
}

.grand-total {
  background-color: #c8e6c9 !important;
  font-weight: bold;
  font-size: 16px;
}

.total-row {
  background-color: #f1f8e9 !important;
}

.no-data {
  text-align: center;
  padding: 40px;
  color: #666;
  font-style: italic;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin: 20px 0;
}

.export-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-export {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-export:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-export:active {
  transform: translateY(0);
}
</style>