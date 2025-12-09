<template>
  <div class="pivot-filters">
    <div class="filters-header">
      <h3>🔍 Filtres</h3>
      <button 
        @click="toggleFilters" 
        class="btn-toggle"
        :class="{ 'collapsed': isCollapsed }"
      >
        {{ isCollapsed ? '📂 Développer' : '📁 Réduire' }}
      </button>
    </div>
    
    <div v-if="!isCollapsed" class="filters-content">
      <!-- Filtres actifs -->
      <div v-if="activeFilters.length > 0" class="active-filters">
        <h4>Filtres actifs:</h4>
        <div class="filter-tags">
          <span 
            v-for="filter in activeFilters" 
            :key="filter.field"
            class="filter-tag"
          >
            {{ getFieldLabel(filter.field) }} 
            {{ getOperatorSymbol(filter.operator) }} 
            {{ formatFilterValue(filter) }}
            <button @click="removeFilter(filter.field)" class="btn-tag-remove">
              ×
            </button>
          </span>
        </div>
      </div>
      
      <!-- Ajouter un filtre -->
      <div class="add-filter">
        <div class="filter-form">
          <div class="form-group">
            <label>Champ:</label>
            <select v-model="newFilter.field" class="form-select">
              <option value="">Sélectionner un champ</option>
              <option 
                v-for="field in filterableFields" 
                :key="field.name"
                :value="field.name"
                :disabled="isFieldAlreadyFiltered(field.name)"
              >
                {{ field.label || field.name }} ({{ field.type }})
              </option>
            </select>
          </div>
          
          <div v-if="newFilter.field" class="form-group">
            <label>Opérateur:</label>
            <select v-model="newFilter.operator" class="form-select">
              <option value="">Sélectionner un opérateur</option>
              <option 
                v-for="op in getAvailableOperators(newFilter.field)" 
                :key="op.value"
                :value="op.value"
              >
                {{ op.label }}
              </option>
            </select>
          </div>
          
          <div v-if="newFilter.field && newFilter.operator" class="form-group">
            <label>Valeur:</label>
            
            <!-- Pour les booléens -->
            <select 
              v-if="getFieldType(newFilter.field) === 'boolean'"
              v-model="newFilter.value"
              class="form-select"
            >
              <option value="true">Vrai</option>
              <option value="false">Faux</option>
            </select>
            
            <!-- Pour les catégories/string avec valeurs distinctes -->
            <select 
              v-else-if="getDistinctValues(newFilter.field).length > 0"
              v-model="newFilter.value"
              class="form-select"
              :multiple="newFilter.operator === 'in'"
            >
              <option 
                v-for="value in getDistinctValues(newFilter.field)" 
                :key="value"
                :value="value"
              >
                {{ value }}
              </option>
            </select>
            
            <!-- Pour les dates -->
            <div v-else-if="getFieldType(newFilter.field) === 'date'" class="date-inputs">
              <template v-if="newFilter.operator === 'between'">
                <input 
                  v-model="newFilter.value[0]"
                  type="date"
                  class="form-input"
                  placeholder="Date de début"
                />
                <span class="date-separator">à</span>
                <input 
                  v-model="newFilter.value[1]"
                  type="date"
                  class="form-input"
                  placeholder="Date de fin"
                />
              </template>
              <template v-else>
                <input 
                  v-model="newFilter.value"
                  :type="newFilter.operator === 'dateEquals' ? 'date' : 'text'"
                  class="form-input"
                  :placeholder="getInputPlaceholder(newFilter.field)"
                />
              </template>
            </div>
            
            <!-- Pour les nombres -->
            <div v-else-if="['number', 'currency'].includes(getFieldType(newFilter.field))" class="number-inputs">
              <template v-if="newFilter.operator === 'between'">
                <input 
                  v-model.number="newFilter.value[0]"
                  type="number"
                  class="form-input"
                  placeholder="Minimum"
                  step="any"
                />
                <span class="number-separator">à</span>
                <input 
                  v-model.number="newFilter.value[1]"
                  type="number"
                  class="form-input"
                  placeholder="Maximum"
                  step="any"
                />
              </template>
              <template v-else>
                <input 
                  v-model.number="newFilter.value"
                  type="number"
                  class="form-input"
                  :placeholder="getInputPlaceholder(newFilter.field)"
                  step="any"
                />
              </template>
            </div>
            
            <!-- Par défaut (texte) -->
            <input 
              v-else
              v-model="newFilter.value"
              type="text"
              class="form-input"
              :placeholder="getInputPlaceholder(newFilter.field)"
            />
          </div>
          
          <!-- Boutons d'action -->
          <div v-if="newFilter.field && newFilter.operator && newFilter.value !== undefined" class="filter-actions">
            <button @click="addFilter" class="btn-add">
              + Ajouter le filtre
            </button>
            <button @click="clearNewFilter" class="btn-cancel">
              Annuler
            </button>
          </div>
        </div>
      </div>
      
      <!-- Filtres prédéfinis -->
      <div class="preset-filters" v-if="presetFilters.length > 0">
        <h4>Filtres prédéfinis:</h4>
        <div class="preset-buttons">
          <button 
            v-for="preset in presetFilters" 
            :key="preset.id"
            @click="applyPresetFilter(preset)"
            class="btn-preset"
          >
            {{ preset.label }}
          </button>
        </div>
      </div>
      
      <!-- Actions globales -->
      <div class="global-actions">
        <button @click="clearAllFilters" class="btn-clear">
          🗑️ Effacer tous les filtres
        </button>
        <button @click="applyFilters" class="btn-apply">
          ✅ Appliquer les filtres
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  filters: {
    type: Object,
    default: () => ({})
  },
  availableFields: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:filters', 'filter'])

// État local
const isCollapsed = ref(false)
const newFilter = ref({
  field: '',
  operator: '',
  value: undefined
})

// Filtres prédéfinis
const presetFilters = ref([
  {
    id: 'current_month',
    label: 'Ce mois-ci',
    field: 'date',
    operator: 'currentMonth'
  },
  {
    id: 'last_month',
    label: 'Le mois dernier',
    field: 'date',
    operator: 'lastMonth'
  },
  {
    id: 'year_to_date',
    label: 'Année en cours',
    field: 'date',
    operator: 'yearToDate'
  },
  {
    id: 'high_value',
    label: 'Ventes > 10 000€',
    field: 'ventes',
    operator: 'greaterThan',
    value: 10000
  }
])

// Computed
const activeFilters = computed(() => {
  return Object.entries(props.filters).map(([field, config]) => ({
    field,
    ...config
  }))
})

const filterableFields = computed(() => {
  return props.availableFields.filter(field => 
    ['string', 'number', 'date', 'boolean', 'currency', 'category'].includes(field.type)
  )
})

// Méthodes
const getFieldLabel = (fieldName) => {
  const field = props.availableFields.find(f => f.name === fieldName)
  return field?.label || fieldName
}

const getFieldType = (fieldName) => {
  const field = props.availableFields.find(f => f.name === fieldName)
  return field?.type || 'string'
}

const getOperatorSymbol = (operator) => {
  const symbols = {
    'equals': '=',
    'notEquals': '≠',
    'contains': 'contient',
    'startsWith': 'commence par',
    'endsWith': 'finit par',
    'greaterThan': '>',
    'lessThan': '<',
    'greaterThanOrEquals': '≥',
    'lessThanOrEquals': '≤',
    'between': 'entre',
    'in': 'dans',
    'notIn': 'pas dans'
  }
  return symbols[operator] || operator
}

const getAvailableOperators = (fieldName) => {
  const fieldType = getFieldType(fieldName)
  
  const operatorsByType = {
    'string': [
      { value: 'equals', label: 'Égal à' },
      { value: 'notEquals', label: 'Différent de' },
      { value: 'contains', label: 'Contient' },
      { value: 'startsWith', label: 'Commence par' },
      { value: 'endsWith', label: 'Finit par' },
      { value: 'in', label: 'Dans la liste' }
    ],
    'number': [
      { value: 'equals', label: 'Égal à' },
      { value: 'notEquals', label: 'Différent de' },
      { value: 'greaterThan', label: 'Supérieur à' },
      { value: 'lessThan', label: 'Inférieur à' },
      { value: 'greaterThanOrEquals', label: 'Supérieur ou égal à' },
      { value: 'lessThanOrEquals', label: 'Inférieur ou égal à' },
      { value: 'between', label: 'Entre' }
    ],
    'currency': [
      { value: 'equals', label: 'Égal à' },
      { value: 'notEquals', label: 'Différent de' },
      { value: 'greaterThan', label: 'Supérieur à' },
      { value: 'lessThan', label: 'Inférieur à' },
      { value: 'greaterThanOrEquals', label: 'Supérieur ou égal à' },
      { value: 'lessThanOrEquals', label: 'Inférieur ou égal à' },
      { value: 'between', label: 'Entre' }
    ],
    'date': [
      { value: 'equals', label: 'Égal à' },
      { value: 'notEquals', label: 'Différent de' },
      { value: 'greaterThan', label: 'Après le' },
      { value: 'lessThan', label: 'Avant le' },
      { value: 'between', label: 'Entre' },
      { value: 'currentMonth', label: 'Ce mois-ci' },
      { value: 'lastMonth', label: 'Le mois dernier' },
      { value: 'yearToDate', label: 'Année en cours' }
    ],
    'boolean': [
      { value: 'equals', label: 'Égal à' }
    ],
    'category': [
      { value: 'equals', label: 'Égal à' },
      { value: 'notEquals', label: 'Différent de' },
      { value: 'in', label: 'Dans la liste' },
      { value: 'notIn', label: 'Pas dans la liste' }
    ]
  }
  
  return operatorsByType[fieldType] || operatorsByType.string
}

const getDistinctValues = (fieldName) => {
  // Dans une vraie implémentation, on irait chercher dans les données
  // Pour l'exemple, retourne des valeurs factices
  const fieldType = getFieldType(fieldName)
  
  if (fieldName === 'region') {
    return ['Nord', 'Sud', 'Est', 'Ouest', 'Centre']
  }
  
  if (fieldName === 'produit') {
    return ['TV', 'Radio', 'Smartphone', 'Tablette', 'Ordinateur']
  }
  
  if (fieldName === 'mois') {
    return ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
            'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
  }
  
  return []
}

const getInputPlaceholder = (fieldName) => {
  const fieldType = getFieldType(fieldName)
  
  if (fieldType === 'number' || fieldType === 'currency') {
    return 'Entrez une valeur numérique'
  }
  
  if (fieldType === 'date') {
    return 'JJ/MM/AAAA ou AAAA-MM-JJ'
  }
  
  return 'Entrez une valeur'
}

const formatFilterValue = (filter) => {
  if (Array.isArray(filter.value)) {
    return filter.value.join(' et ')
  }
  
  if (filter.operator === 'currentMonth') {
    return 'ce mois-ci'
  }
  
  if (filter.operator === 'lastMonth') {
    return 'le mois dernier'
  }
  
  if (filter.operator === 'yearToDate') {
    return 'cette année'
  }
  
  return filter.value
}

const isFieldAlreadyFiltered = (fieldName) => {
  return fieldName in props.filters
}

// Actions
const toggleFilters = () => {
  isCollapsed.value = !isCollapsed.value
}

const addFilter = () => {
  if (!newFilter.value.field || !newFilter.value.operator) return
  
  const updatedFilters = { ...props.filters }
  updatedFilters[newFilter.value.field] = {
    operator: newFilter.value.operator,
    value: newFilter.value.value
  }
  
  emit('update:filters', updatedFilters)
  clearNewFilter()
}

const removeFilter = (fieldName) => {
  const updatedFilters = { ...props.filters }
  delete updatedFilters[fieldName]
  emit('update:filters', updatedFilters)
}

const clearAllFilters = () => {
  emit('update:filters', {})
}

const clearNewFilter = () => {
  newFilter.value = {
    field: '',
    operator: '',
    value: undefined
  }
}

const applyFilters = () => {
  emit('filter', props.filters)
}

const applyPresetFilter = (preset) => {
  const updatedFilters = { ...props.filters }
  updatedFilters[preset.field] = {
    operator: preset.operator,
    value: preset.value
  }
  
  emit('update:filters', updatedFilters)
}

// Watchers
watch(() => props.filters, () => {
  emit('filter', props.filters)
}, { deep: true })

watch(() => newFilter.value.field, (newField) => {
  if (newField) {
    // Réinitialiser l'opérateur et la valeur quand le champ change
    newFilter.value.operator = ''
    newFilter.value.value = undefined
  }
})

watch(() => newFilter.value.operator, (newOperator) => {
  if (newOperator === 'between') {
    // Initialiser la valeur comme un tableau pour 'between'
    newFilter.value.value = ['', '']
  } else if (newOperator === 'in') {
    // Initialiser comme tableau vide pour 'in'
    newFilter.value.value = []
  } else if (newOperator === 'currentMonth' || 
             newOperator === 'lastMonth' || 
             newOperator === 'yearToDate') {
    // Pas besoin de valeur pour ces opérateurs prédéfinis
    newFilter.value.value = undefined
  } else if (newFilter.value.value === undefined) {
    // Réinitialiser la valeur pour les autres opérateurs
    newFilter.value.value = ''
  }
})
</script>

<style scoped>
.pivot-filters {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #4a6fa5;
}

.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.filters-header h3 {
  margin: 0;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-toggle {
  padding: 6px 12px;
  background-color: #e2e8f0;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn-toggle:hover {
  background-color: #cbd5e0;
}

.btn-toggle.collapsed {
  background-color: #c6f6d5;
}

.filters-content {
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.active-filters h4 {
  color: #4a6fa5;
  margin-bottom: 10px;
  font-size: 16px;
}

.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  font-size: 14px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.btn-tag-remove {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
}

.btn-tag-remove:hover {
  color: #fed7d7;
}

.add-filter {
  background-color: #f7fafc;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.filter-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-weight: 600;
  margin-bottom: 5px;
  color: #4a5568;
  font-size: 14px;
}

.form-select,
.form-input {
  padding: 8px 12px;
  border: 2px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-select:focus,
.form-input:focus {
  outline: none;
  border-color: #4a6fa5;
  box-shadow: 0 0 0 3px rgba(74, 111, 165, 0.1);
}

.form-select[multiple] {
  min-height: 100px;
}

.date-inputs,
.number-inputs {
  display: flex;
  align-items: center;
  gap: 10px;
}

.date-separator,
.number-separator {
  color: #718096;
  font-weight: 600;
}

.filter-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.btn-add,
.btn-cancel,
.btn-clear,
.btn-apply,
.btn-preset {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-add {
  background-color: #48bb78;
  color: white;
}

.btn-add:hover {
  background-color: #38a169;
}

.btn-cancel {
  background-color: #e2e8f0;
  color: #4a5568;
}

.btn-cancel:hover {
  background-color: #cbd5e0;
}

.preset-filters {
  margin-bottom: 20px;
}

.preset-filters h4 {
  color: #4a6fa5;
  margin-bottom: 10px;
  font-size: 16px;
}

.preset-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-preset {
  background-color: #bee3f8;
  color: #2c5282;
}

.btn-preset:hover {
  background-color: #90cdf4;
}

.global-actions {
  display: flex;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}

.btn-clear {
  background-color: #fed7d7;
  color: #9b2c2c;
}

.btn-clear:hover {
  background-color: #fc8181;
  color: white;
}

.btn-apply {
  background-color: #c6f6d5;
  color: #276749;
}

.btn-apply:hover {
  background-color: #48bb78;
  color: white;
}

/* Animation pour l'ajout de filtre */
.filter-tag-enter-active,
.filter-tag-leave-active {
  transition: all 0.3s ease;
}

.filter-tag-enter-from,
.filter-tag-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

/* Responsive */
@media (max-width: 768px) {
  .filter-form {
    grid-template-columns: 1fr;
  }
  
  .date-inputs,
  .number-inputs {
    flex-direction: column;
    align-items: stretch;
  }
  
  .date-separator,
  .number-separator {
    text-align: center;
  }
}
</style>