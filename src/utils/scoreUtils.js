/**
 * Converts raw scores to percentages that sum to 100%
 * 
 * @param {Object} scores - Object with profession names as keys and raw scores as values
 *   Example: { מתמטיקה: 27.5, תכנות: 20.3, מדעים: 15.8, גרפיקה: 10.2 }
 * 
 * @returns {Object} Object with same keys but values as percentages summing to 100
 *   Example: { מתמטיקה: 43.55, תכנות: 32.24, מדעים: 25.12, גרפיקה: -0.91 }
 *   
 * Edge case: If all scores are 0, returns object with all values as 0
 */
export function calculatePercentages(scores) {
  const total = Object.values(scores).reduce((sum, value) => sum + value, 0)
  
  // Edge case: no points awarded
  if (total === 0) {
    const result = {}
    Object.keys(scores).forEach(profession => {
      result[profession] = 0
    })
    return result
  }
  
  // Calculate percentages
  const percentages = {}
  Object.entries(scores).forEach(([profession, score]) => {
    percentages[profession] = Math.round((score / total) * 100 * 100) / 100 // Round to 2 decimals
  })
  
  return percentages
}
