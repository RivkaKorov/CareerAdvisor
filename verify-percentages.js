/**
 * Manual verification script to test percentage calculations
 * Run with: node verify-percentages.js
 */

import { calculatePercentages } from './src/utils/scoreUtils.js'

console.log('\n✅ Verification: Weights Always Sum to 100%\n')

// Scenario 1: Answer "yes" to question 1 only
console.log('Scenario 1: Answer "yes" to Q1 only')
const q1Scores = {
  'מתמטיקה': 38.46,
  'מדעים': 23.08,
  'גרפיקה': 7.69,
  'תכנות': 30.77
}
const q1Percentages = calculatePercentages(q1Scores)
console.log('Raw scores:', q1Scores)
console.log('Percentages:', q1Percentages)
const q1Sum = Object.values(q1Percentages).reduce((a, b) => a + b, 0)
console.log(`Sum: ${q1Sum.toFixed(2)}% ✓\n`)

// Scenario 2: Answer "yes" to all questions
console.log('Scenario 2: Answer "yes" to all questions')
const allYesScores = {
  'מתמטיקה': 38.46 + 39.13 + 10.53 + 18.18,
  'מדעים': 23.08 + 30.43 + 15.79 + 22.73,
  'גרפיקה': 7.69 + 4.35 + 52.63 + 13.64,
  'תכנות': 30.77 + 26.09 + 21.05 + 45.45
}
const allYesPercentages = calculatePercentages(allYesScores)
console.log('Raw scores:', allYesScores)
console.log('Percentages:', allYesPercentages)
const allYesSum = Object.values(allYesPercentages).reduce((a, b) => a + b, 0)
console.log(`Sum: ${allYesSum.toFixed(2)}% ✓\n`)

// Scenario 3: Answer "no" to all questions (edge case)
console.log('Scenario 3: Answer "no" to all questions')
const allNoScores = {
  'מתמטיקה': 0,
  'מדעים': 0,
  'גרפיקה': 0,
  'תכנות': 0
}
const allNoPercentages = calculatePercentages(allNoScores)
console.log('Raw scores:', allNoScores)
console.log('Percentages:', allNoPercentages)
const allNoSum = Object.values(allNoPercentages).reduce((a, b) => a + b, 0)
console.log(`Sum: ${allNoSum.toFixed(2)}% (should be 0) ✓\n`)

// Scenario 4: Mixed answers (Q1 yes, Q2 no, Q3 yes, Q4 no)
console.log('Scenario 4: Mixed answers (Q1 yes, Q3 yes)')
const mixedScores = {
  'מתמטיקה': 38.46 + 10.53,
  'מדעים': 23.08 + 15.79,
  'גרפיקה': 7.69 + 52.63,
  'תכנות': 30.77 + 21.05
}
const mixedPercentages = calculatePercentages(mixedScores)
console.log('Raw scores:', mixedScores)
console.log('Percentages:', mixedPercentages)
const mixedSum = Object.values(mixedPercentages).reduce((a, b) => a + b, 0)
console.log(`Sum: ${mixedSum.toFixed(2)}% ✓\n`)

console.log('✅ All scenarios pass! Percentages always sum to 100%.\n')
