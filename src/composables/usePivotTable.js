import { ref, computed } from 'vue'
import * as XLSX from 'xlsx'

export function usePivotTable(rawData, config) {
  // Données calculées
  const pivotData = ref([])
  const columnHeaders = ref([])
  const rowGroups = ref([])
  const columnTotals = ref([])
  const grandTotal = ref(0)

  // Calcul du tableau croisé
  const calculatePivot = () => {
    if (!rawData || !config.value) return
    
    const { rows, columns, values, filters } = config.value
    
    // Appliquer les filtres
    let filteredData = applyFilters(rawData, filters)
    
    // Grouper les données
    const groupedData = groupData(filteredData, rows, columns, values)
    
    // Structurer pour l'affichage
    const structuredData = structurePivotData(groupedData, rows, columns, values)
    
    // Mettre à jour les refs
    pivotData.value = structuredData.data
    columnHeaders.value = structuredData.columnHeaders
    rowGroups.value = structuredData.rowGroups
    columnTotals.value = structuredData.columnTotals
    grandTotal.value = structuredData.grandTotal
  }

  // Fonctions de calcul
  const applyFilters = (data, filters) => {
    return data.filter(item => {
      return Object.entries(filters).every(([key, filter]) => {
        if (!filter || !filter.value) return true
        
        const itemValue = item[key]
        
        switch (filter.operator) {
          case 'equals':
            return itemValue == filter.value
          case 'notEquals':
            return itemValue != filter.value
          case 'contains':
            return String(itemValue).includes(filter.value)
          case 'greaterThan':
            return itemValue > filter.value
          case 'lessThan':
            return itemValue < filter.value
          case 'between':
            return itemValue >= filter.value[0] && itemValue <= filter.value[1]
          default:
            return true
        }
      })
    })
  }

  const groupData = (data, rows, columns, values) => {
    const groups = {}
    
    data.forEach(item => {
      // Créer la clé de groupe pour les lignes
      const rowKey = rows.map(r => item[r] || 'N/A').join('|')
      
      // Créer la clé de groupe pour les colonnes
      const colKey = columns.map(c => item[c] || 'N/A').join('|')
      
      // Initialiser le groupe s'il n'existe pas
      if (!groups[rowKey]) {
        groups[rowKey] = {}
      }
      
      if (!groups[rowKey][colKey]) {
        groups[rowKey][colKey] = {
          count: 0,
          sum: {},
          avg: {},
          min: {},
          max: {}
        }
        
        // Initialiser les valeurs
        values.forEach(value => {
          groups[rowKey][colKey].sum[value] = 0
          groups[rowKey][colKey].avg[value] = { sum: 0, count: 0 }
          groups[rowKey][colKey].min[value] = Infinity
          groups[rowKey][colKey].max[value] = -Infinity
        })
      }
      
      // Accumuler les valeurs
      values.forEach(value => {
        const val = parseFloat(item[value]) || 0
        
        groups[rowKey][colKey].count++
        groups[rowKey][colKey].sum[value] += val
        
        // Pour la moyenne
        groups[rowKey][colKey].avg[value].sum += val
        groups[rowKey][colKey].avg[value].count++
        
        // Min/Max
        if (val < groups[rowKey][colKey].min[value]) {
          groups[rowKey][colKey].min[value] = val
        }
        if (val > groups[rowKey][colKey].max[value]) {
          groups[rowKey][colKey].max[value] = val
        }
      })
    })
    
    return groups
  }

  const structurePivotData = (groupedData, rows, columns, values) => {
    // Cette fonction structure les données pour l'affichage
    // C'est la partie la plus complexe du tableau croisé
    
    const result = {
      data: [],
      columnHeaders: [],
      rowGroups: [],
      columnTotals: [],
      grandTotal: 0
    }
    
    // Implémentation simplifiée
    Object.entries(groupedData).forEach(([rowKey, colGroups]) => {
      const rowData = { rowKey }
      
      Object.entries(colGroups).forEach(([colKey, metrics]) => {
        values.forEach(value => {
          rowData[`${colKey}_${value}`] = metrics.sum[value]
        })
      })
      
      result.data.push(rowData)
    })
    
    return result
  }

  // Export
  const exportToCSV = () => {
    if (pivotData.value.length === 0) return
    
    const headers = Object.keys(pivotData.value[0])
    const csvContent = [
      headers.join(','),
      ...pivotData.value.map(row => 
        headers.map(header => JSON.stringify(row[header] || '')).join(',')
      )
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `pivot-table-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }
  

  const exportToExcel = () => {
    if (pivotData.value.length === 0) return
    
    const ws = XLSX.utils.json_to_sheet(pivotData.value)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Tableau Croisé')
    XLSX.writeFile(wb, `pivot-table-${new Date().toISOString().split('T')[0]}.xlsx`)
  }
  

  // Retourner les méthodes et données
  return {
    pivotData,
    columnHeaders,
    rowGroups,
    columnTotals,
    grandTotal,
    refreshPivot: calculatePivot,
    exportToCSV,
    exportToExcel
  }
  
}
// Dans usePivotTable.js, ajoutez cette fonction :
const applyFilters = (data, filters) => {
  if (!filters || Object.keys(filters).length === 0) {
    return data
  }
  
  return data.filter(item => {
    return Object.entries(filters).every(([field, filterConfig]) => {
      const { operator, value } = filterConfig
      const itemValue = item[field]
      
      // Gestion des cas spéciaux pour les dates
      if (field === 'date' || field.includes('date') || field.includes('Date')) {
        return applyDateFilter(itemValue, operator, value)
      }
      
      // Opérateurs standard
      switch (operator) {
        case 'equals':
          return itemValue == value
        case 'notEquals':
          return itemValue != value
        case 'contains':
          return String(itemValue).toLowerCase().includes(String(value).toLowerCase())
        case 'startsWith':
          return String(itemValue).toLowerCase().startsWith(String(value).toLowerCase())
        case 'endsWith':
          return String(itemValue).toLowerCase().endsWith(String(value).toLowerCase())
        case 'greaterThan':
          return Number(itemValue) > Number(value)
        case 'lessThan':
          return Number(itemValue) < Number(value)
        case 'greaterThanOrEquals':
          return Number(itemValue) >= Number(value)
        case 'lessThanOrEquals':
          return Number(itemValue) <= Number(value)
        case 'between':
          return Number(itemValue) >= Number(value[0]) && 
                 Number(itemValue) <= Number(value[1])
        case 'in':
          return Array.isArray(value) ? value.includes(itemValue) : false
        case 'notIn':
          return Array.isArray(value) ? !value.includes(itemValue) : true
        default:
          return true
      }
    })
  })
}

const applyDateFilter = (itemDate, operator, value) => {
  const date = new Date(itemDate)
  const today = new Date()
  
  switch (operator) {
    case 'currentMonth':
      return date.getMonth() === today.getMonth() && 
             date.getFullYear() === today.getFullYear()
    case 'lastMonth':
      const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
      return date.getMonth() === lastMonth.getMonth() && 
             date.getFullYear() === lastMonth.getFullYear()
    case 'yearToDate':
      return date.getFullYear() === today.getFullYear()
    case 'between':
      const start = new Date(value[0])
      const end = new Date(value[1])
      return date >= start && date <= end
    case 'greaterThan':
      return date > new Date(value)
    case 'lessThan':
      return date < new Date(value)
    default:
      return true
  }
}