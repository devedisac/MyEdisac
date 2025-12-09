// Fonctions utilitaires pour le tableau croisé

export function generatePivotMatrix(data, rows, columns, values, aggregation = 'sum') {
  const matrix = {}
  const rowKeys = new Set()
  const colKeys = new Set()
  
  // Remplir la matrice
  data.forEach(item => {
    const rowKey = rows.map(r => item[r]).join('|')
    const colKey = columns.map(c => item[c]).join('|')
    
    rowKeys.add(rowKey)
    colKeys.add(colKey)
    
    if (!matrix[rowKey]) matrix[rowKey] = {}
    if (!matrix[rowKey][colKey]) matrix[rowKey][colKey] = {}
    
    values.forEach(value => {
      if (!matrix[rowKey][colKey][value]) {
        matrix[rowKey][colKey][value] = {
          sum: 0,
          count: 0,
          values: []
        }
      }
      
      const val = parseFloat(item[value]) || 0
      matrix[rowKey][colKey][value].sum += val
      matrix[rowKey][colKey][value].count++
      matrix[rowKey][colKey][value].values.push(val)
    })
  })
  
  // Calculer l'agrégation
  const result = {}
  Object.keys(matrix).forEach(rowKey => {
    result[rowKey] = {}
    Object.keys(matrix[rowKey]).forEach(colKey => {
      result[rowKey][colKey] = {}
      values.forEach(value => {
        const data = matrix[rowKey][colKey][value]
        
        switch (aggregation) {
          case 'sum':
            result[rowKey][colKey][value] = data.sum
            break
          case 'avg':
            result[rowKey][colKey][value] = data.count > 0 ? data.sum / data.count : 0
            break
          case 'count':
            result[rowKey][colKey][value] = data.count
            break
          case 'min':
            result[rowKey][colKey][value] = Math.min(...data.values)
            break
          case 'max':
            result[rowKey][colKey][value] = Math.max(...data.values)
            break
        }
      })
    })
  })
  
  return {
    matrix: result,
    rowKeys: Array.from(rowKeys),
    colKeys: Array.from(colKeys)
  }
}

export function formatPivotForDisplay(matrix, rows, columns, values) {
  const formatted = []
  
  // En-têtes
  const headers = [...rows, ...columns.map(c => `${c} (${values.join('/')})`)]
  formatted.push(headers)
  
  // Données
  Object.entries(matrix).forEach(([rowKey, colData]) => {
    const row = rowKey.split('|')
    
    Object.entries(colData).forEach(([colKey, valueData]) => {
      const rowData = [...row]
      
      values.forEach(value => {
        rowData.push(valueData[value] || 0)
      })
      
      formatted.push(rowData)
    })
  })
  
  return formatted
}