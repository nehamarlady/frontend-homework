const characters = require('../../data/04-data.js');

// Identify missing values
function isMissing(value) {
  // TODO 1:
  // Check whether the value is null, undefined,
  // an empty string, whitespace or 'unknown'.
  // Return true if the value is missing.

  return false;
}

// Validate height
function isValidHeight(height) {
  // TODO 2:
  // Check whether the height is missing.
  // Convert the height into a number.
  // Check whether it is a finite positive number.

  return false;
}

// Validate birth date
function isValidDate(value) {
  // TODO 3:
  // Check whether the birth date is missing.
  // Validate the YYYY-MM-DD format.
  // Check whether the date is a valid calendar date.

  return false;
}

// Remove duplicate records based on ID
function removeDuplicates(data) {
  // TODO 4:
  // Create a Set to store previously encountered IDs.
  // Use filter() to remove duplicate records.
  // Retain the first occurrence of each ID.

  return data;
}

// Identify missing values
function identifyMissingValues(data) {
  // TODO 5:
  // Use filter() and isMissing() to count missing
  // names, heights and birth dates.

  return {
    missingNames: 0,
    missingHeights: 0,
    missingBirthDates: 0,
  };
}

// Identify invalid values
function validateData(data) {
  // TODO 6:
  // Count invalid heights using isValidHeight().
  // Count invalid birth dates using isValidDate().
  // Do not count missing values as invalid values.

  return {
    invalidHeights: 0,
    invalidBirthDates: 0,
  };
}

// Normalize and clean the dataset
function normalizeData(data) {
  // TODO 7:
  // Use map() to create a new array.
  // Use the spread operator to create new objects.
  // Remove unnecessary whitespace from names.
  // Convert valid heights into numbers.
  // Replace missing and invalid values with null.
  // Preserve the original dataset.

  return data;
}

// Generate data quality summary
function generateSummary(data) {
  // TODO 8:
  // Use reduce() to classify and count records.
  //
  // Valid: No missing or invalid values.
  // Incomplete: Contains missing values but no invalid values.
  // Invalid: Contains at least one invalid value.
  //
  // Invalid records take priority over incomplete records.

  return {
    validRecords: 0,
    incompleteRecords: 0,
    invalidRecords: 0,
  };
}

// Store a snapshot of the original dataset
const originalSnapshot = JSON.stringify(characters);

// 1. Display original dataset
console.log('\n1. Original Dataset');
console.table(characters);

// 2. Remove duplicate records
const uniqueCharacters = removeDuplicates(characters);

const duplicateCount = characters.length - uniqueCharacters.length;

console.log('\n2. Duplicate Analysis');

console.table({
  originalRecords: characters.length,
  duplicateRecords: duplicateCount,
  uniqueRecords: uniqueCharacters.length,
});

// 3. Identify missing values
const missingValues = identifyMissingValues(uniqueCharacters);

console.log('\n3. Missing Values Analysis');
console.table(missingValues);

// 4. Identify invalid values
const invalidValues = validateData(uniqueCharacters);

console.log('\n4. Invalid Values Analysis');
console.table(invalidValues);

// 5. Generate data quality summary
const qualitySummary = generateSummary(uniqueCharacters);

console.log('\n5. Data Quality Summary');
console.table(qualitySummary);

// 6. Clean and normalize the dataset
const cleanedCharacters = normalizeData(uniqueCharacters);

console.log('\n6. Cleaned Dataset');
console.table(cleanedCharacters);

// 7. Verify that the original dataset was not modified
const originalPreserved = originalSnapshot === JSON.stringify(characters);

console.log('\n7. Data Cleaning Summary');

console.table({
  originalRecords: characters.length,
  duplicatesRemoved: duplicateCount,
  processedRecords: cleanedCharacters.length,
  originalDatasetPreserved: originalPreserved,
});

console.log('\nData processing finished.');