# HW4 — Data Handling and Data Quality

## Problem Statement

Real-world applications often receive data containing missing values, invalid values, duplicate records, inconsistent data types, and formatting issues. Before using this data in an application or dashboard, it is important to validate, clean, and normalize it.

In this exercise, you will work with a Star Wars character dataset (`data/04-data.js`) containing intentional data quality issues.

Your task is to identify these issues, clean the dataset, and generate a data quality summary using JavaScript. The original dataset must remain unchanged throughout the process.

## How to Solve the Problem

Complete the eight TODOs provided in `starter/app.js`.

### 1. Identify Missing Values

Implement the `isMissing()` function to identify missing values, including:

- `null` and `undefined`
- Empty strings
- Strings containing only whitespace
- Values marked as `unknown`

### 2. Validate Heights

Implement the `isValidHeight()` function to validate character heights.

- Check whether the value is missing.
- Convert numerical strings into numbers using `Number()`.
- Use `Number.isFinite()` to check whether the converted value is a finite number.
- Ensure that the height is greater than zero.

### 3. Validate Birth Dates

Implement the `isValidDate()` function to validate birth dates.

- Check whether the value is missing.
- Use a regular expression to verify the `YYYY-MM-DD` format.
- Use the JavaScript `Date` object to verify that the date is a valid calendar date.

### 4. Remove Duplicate Records

Implement the `removeDuplicates()` function to identify and remove records with duplicate IDs.

Use a `Set` to keep track of previously encountered IDs and the `filter()` method to retain only the first occurrence of each ID.

### 5. Analyze Missing Values

Implement the `identifyMissingValues()` function to calculate the number of missing names, heights, and birth dates.

Use the `filter()` method along with the previously implemented `isMissing()` function.

### 6. Analyze Invalid Values

Implement the `validateData()` function to calculate the number of invalid heights and birth dates.

Use the previously implemented validation functions. Missing values should not be counted as invalid values.

### 7. Clean and Normalize the Dataset

Implement the `normalizeData()` function to transform the dataset.

- Remove unnecessary whitespace using `trim()`.
- Convert valid heights into numerical values.
- Replace missing and invalid values with `null`.
- Preserve valid birth dates in `YYYY-MM-DD` format.
- Use `map()` and the spread operator to create new records without modifying the original dataset.

### 8. Generate a Data Quality Summary

Implement the `generateSummary()` function using the `reduce()` method to classify records into three categories:

- **Valid:** Records containing no missing or invalid values.
- **Incomplete:** Records containing at least one missing value but no invalid values.
- **Invalid:** Records containing at least one invalid value.

If a record contains both missing and invalid values, classify it as invalid.

Perform the analysis after removing duplicates but before cleaning the dataset.

### Running the Exercise

Make sure Node.js is installed on your system.

From the project root, run the following command:

```bash
node hw4-data-handling/starter/app.js
```

Use the terminal output to verify your implementation. The starter file already includes the necessary `console.log()` and `console.table()` statements to display the analysis and cleaned dataset.

## Technologies and Concepts Learned

### Technologies

- **JavaScript (ES6+):** Data processing, validation, and transformation.
- **Node.js:** Executing JavaScript directly in the terminal.
- **CommonJS Modules:** Importing and exporting datasets using `require()` and `module.exports`.

### JavaScript Concepts

- Array methods: `map()`, `filter()`, and `reduce()`
- Data type conversion using `Number()`
- Numeric validation using `Number.isFinite()`
- String manipulation using `trim()` and `toLowerCase()`
- Date validation using regular expressions and the `Date` object
- Duplicate detection using `Set`
- Object manipulation using the spread operator
- Data immutability
- Missing and invalid data handling
- Data normalization and analysis
- Displaying structured data using `console.table()`

These concepts will help you prepare reliable datasets before displaying information in frontend applications, charts, tables, and dashboards.