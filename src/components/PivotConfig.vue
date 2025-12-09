<template>
  <div class="pivot-config">
    <div class="config-section">
      <h3>📊 Configuration du Tableau Croisé</h3>
      
      <!-- Lignes -->
      <div class="field-group">
        <label>Lignes:</label>
        <draggable 
          v-model="localRows" 
          group="fields" 
          item-key="name"
          class="drag-area"
        >
          <template #item="{ element }">
            <div class="field-item">
              <span class="field-icon">📋</span>
              {{ element.label || element.name }}
              <button @click="removeField('rows', element.name)" class="btn-remove">
                ×
              </button>
            </div>
          </template>
        </draggable>
        <div class="hint">Glissez les champs ici pour les lignes</div>
      </div>
      
      <!-- Colonnes -->
      <div class="field-group">
        <label>Colonnes:</label>
        <draggable 
          v-model="localColumns" 
          group="fields" 
          item-key="name"
          class="drag-area"
        >
          <template #item="{ element }">
            <div class="field-item">
              <span class="field-icon">📊</span>
              {{ element.label || element.name }}
              <button @click="removeField('columns', element.name)" class="btn-remove">
                ×
              </button>
            </div>
          </template>
        </draggable>
        <div class="hint">Glissez les champs ici pour les colonnes</div>
      </div>
      
      <!-- Valeurs -->
      <div class="field-group">
        <label>Valeurs:</label>
        <draggable 
          v-model="localValues" 
          group="fields" 
          item-key="name"
          class="drag-area"
        >
          <template #item="{ element }">
            <div class="field-item">
              <span class="field-icon">💰</span>
              {{ element.label || element.name }}
              <select 
                v-model="element.aggregation" 
                @change="updateAggregation(element)"
                class="aggregation-select"
              >
                <option value="sum">Somme</option>
                <option value="avg">Moyenne</option>
                <option value="count">Nombre</option>
                <option value="min">Minimum</option>
                <option value="max">Maximum</option>
              </select>
              <button @click="removeField('values', element.name)" class="btn-remove">
                ×
              </button>
            </div>
          </template>
        </draggable>
        <div class="hint">Glissez les champs numériques ici</div>
      </div>
      
      <!-- Champs disponibles -->
      <div class="available-fields">
        <h4>Champs disponibles:</h4>
        <draggable 
          :list="availableFields" 
          group="fields" 
          item-key="name"
          class="drag-area available"
        >
          <template #item="{ element }">
            <div class="field-item available">
              <span :class="getFieldIcon(element.type)"></span>
              {{ element.label || element.name }}
              <span class="field-type">{{ element.type }}</span>
            </div>
          </template>
        </draggable>
      </div>
      
      <!-- Actions -->
      <div class="config-actions">
        <button @click="resetConfig" class="btn-reset">
          🔄 Réinitialiser
        </button>
        <button @click="applyConfig" class="btn-apply">
          ✅ Appliquer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import draggable from 'vuedraggable'

const props = defineProps({
  rows: Array,
  columns: Array,
  values: Array,
  availableFields: Array
})

const emit = defineEmits(['update:rows', 'update:columns', 'update:values', 'update'])

// Données locales
const localRows = ref([...props.rows])
const localColumns = ref([...props.columns])
const localValues = ref([...props.values])

// Computed pour les champs disponibles (non utilisés)
const availableFields = computed(() => {
  const usedFields = [
    ...localRows.value.map(f => f.name),
    ...localColumns.value.map(f => f.name),
    ...localValues.value.map(f => f.name)
  ]
  
  return props.availableFields.filter(field => 
    !usedFields.includes(field.name)
  )
})

// Méthodes
const removeField = (type, fieldName) => {
  if (type === 'rows') {
    localRows.value = localRows.value.filter(f => f.name !== fieldName)
  } else if (type === 'columns') {
    localColumns.value = localColumns.value.filter(f => f.name !== fieldName)
  } else if (type === 'values') {
    localValues.value = localValues.value.filter(f => f.name !== fieldName)
  }
}

const updateAggregation = (field) => {
  emit('update', {
    rows: localRows.value,
    columns: localColumns.value,
    values: localValues.value
  })
}

const resetConfig = () => {
  localRows.value = []
  localColumns.value = []
  localValues.value = []
  applyConfig()
}

const applyConfig = () => {
  emit('update:rows', localRows.value)
  emit('update:columns', localColumns.value)
  emit('update:values', localValues.value)
  emit('update', {
    rows: localRows.value,
    columns: localColumns.value,
    values: localValues.value
  })
}

const getFieldIcon = (type) => {
  const icons = {
    'string': '📝',
    'number': '🔢',
    'currency': '💰',
    'date': '📅',
    'boolean': '✅',
    'category': '🏷️'
  }
  return icons[type] || '📌'
}

// Watchers pour la synchronisation
watch(() => props.rows, (newVal) => {
  localRows.value = [...newVal]
})

watch(() => props.columns, (newVal) => {
  localColumns.value = [...newVal]
})

watch(() => props.values, (newVal) => {
  localValues.value = [...newVal]
})
</script>

<style scoped>
.pivot-config {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.config-section h3 {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 2px solid #4a6fa5;
  padding-bottom: 10px;
}

.field-group {
  margin-bottom: 20px;
}

.field-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: #4a6fa5;
}

.drag-area {
  min-height: 50px;
  padding: 10px;
  border: 2px dashed #cbd5e0;
  border-radius: 8px;
  background-color: #f7fafc;
  transition: all 0.3s;
}

.drag-area:hover {
  border-color: #4a6fa5;
  background-color: #edf2f7;
}

.drag-area.available {
  min-height: 150px;
  max-height: 300px;
  overflow-y: auto;
}

.field-item {
  display: flex;
  align-items: center;
  padding: 10px;
  margin-bottom: 5px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: move;
  transition: all 0.2s;
}

.field-item:hover {
  background-color: #e6fffa;
  border-color: #4fd1c7;
  transform: translateX(5px);
}

.field-item.available {
  background-color: #f0fff4;
  border-color: #9ae6b4;
}

.field-icon {
  margin-right: 10px;
  font-size: 18px;
}

.field-type {
  margin-left: auto;
  font-size: 12px;
  color: #718096;
  background: #e2e8f0;
  padding: 2px 8px;
  border-radius: 12px;
}

.btn-remove {
  margin-left: auto;
  background: none;
  border: none;
  color: #e53e3e;
  font-size: 20px;
  cursor: pointer;
  padding: 0 5px;
}

.btn-remove:hover {
  color: #c53030;
  transform: scale(1.2);
}

.aggregation-select {
  margin-left: auto;
  margin-right: 10px;
  padding: 4px 8px;
  border: 1px solid #cbd5e0;
  border-radius: 4px;
  background: white;
  font-size: 12px;
}

.hint {
  font-size: 12px;
  color: #718096;
  margin-top: 5px;
  font-style: italic;
}

.available-fields h4 {
  color: #2d3748;
  margin-bottom: 10px;
}

.config-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}

.btn-reset, .btn-apply {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-reset {
  background-color: #fed7d7;
  color: #9b2c2c;
}

.btn-reset:hover {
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
</style>