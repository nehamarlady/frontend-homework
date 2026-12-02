const characters = require('../../data/04-data.js');

// Identify missing values
function isMissing(value) {
  return (
    value === null ||
    value === undefined ||
    (typeof value === 'string' && (value.trim() === '' || value.trim().toLowerCase() === 'unknown'))
  );
}

// Validate height
function isValidHeight(height) {
  if (isMissing(height)) {
    return false;
  }

  if (typeof height !== 'string' && typeof height !== 'number') {
    return false;
  }

  const numericHeight = Number(height);

  return Number.isFinite(numericHeight) && numericHeight > 0;
}

// Validate birth date
function isValidDate(value) {
  if (isMissing(value) || typeof value !== 'string') {
    return false;
  }

  const dateString = value.trim();

  // Check YYYY-MM-DD format
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false;
  }

  const date = new Date(dateString);

  // Check whether the date exists
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === dateString;
}

// Remove duplicate records based on ID
function removeDuplicates(data) {
  const seenIds = new Set();

  return data.filter((character) => {
    if (seenIds.has(character.id)) {
      return false;
    }

    seenIds.add(character.id);

    return true;
  });
}

// Identify missing values
function identifyMissingValues(data) {
  return {
    missingNames: data.filter((character) => isMissing(character.name)).length,

    missingHeights: data.filter((character) => isMissing(character.height)).length,

    missingBirthDates: data.filter((character) => isMissing(character.birth_year)).length,
  };
}

// Identify invalid values
function validateData(data) {
  return {
    invalidHeights: data.filter(
      (character) => !isMissing(character.height) && !isValidHeight(character.height),
    ).length,

    invalidBirthDates: data.filter(
      (character) => !isMissing(character.birth_year) && !isValidDate(character.birth_year),
    ).length,
  };
}

// Normalize and clean the dataset
function normalizeData(data) {
  return data.map((character) => ({
    ...character,

    name: isMissing(character.name) ? null : character.name.trim(),

    height: isValidHeight(character.height) ? Number(character.height) : null,

    birth_year: isValidDate(character.birth_year) ? character.birth_year.trim() : null,
  }));
}

// Generate data quality summary
function generateSummary(data) {
  return data.reduce(
    (summary, character) => {
      const hasMissingValues =
        isMissing(character.name) || isMissing(character.height) || isMissing(character.birth_year);

      const hasInvalidValues =
        (!isMissing(character.height) && !isValidHeight(character.height)) ||
        (!isMissing(character.birth_year) && !isValidDate(character.birth_year));

      if (hasInvalidValues) {
        summary.invalidRecords += 1;
      } else if (hasMissingValues) {
        summary.incompleteRecords += 1;
      } else {
        summary.validRecords += 1;
      }

      return summary;
    },
    {
      validRecords: 0,
      incompleteRecords: 0,
      invalidRecords: 0,
    },
  );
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

// 5. Generate data quality summary before cleaning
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

console.log('\nData processing completed successfully.');
