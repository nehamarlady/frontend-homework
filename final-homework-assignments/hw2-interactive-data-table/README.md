# HW2 — Interactive Data Table

## 1. Overview

In this exercise, you will build an interactive Star Wars Character Directory using React, JavaScript, and Bootstrap.

You will work with a dataset containing 20 Star Wars characters and implement an interactive data table that allows users to search, filter, and sort character information.


## 2. Learning Objectives

After completing this exercise, you should be able to:

- Create reusable React components.
- Pass data between components using props.
- Dynamically render table rows using `map()`.
- Manage component state using the `useState()` hook.
- Implement controlled inputs and dropdown menus.
- Search and filter datasets using `filter()`.
- Sort textual and numerical data using `sort()`.
- Understand array immutability.
- Implement conditional rendering.
- Handle user interactions and reset application state.
- Create responsive and accessible data tables using Bootstrap.


## 5. Getting Started

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Navigate to `hw2-interactive-data-table/starter/index.html`.
4. Right-click the file and select **Open with Live Server**.
5. Open `starter/App.jsx`.
6. Complete the TODO sections by following the instructions below.

The starter application provides the layout, search input, dropdown menus, reset button, and table structure. However, the interactive functionality has not yet been implemented.

### Starter Application

![Starter application](images/starter-output.png)

##  Understanding the Dataset

The dataset is provided in `data/02-data.js`.

Each character contains four attributes:

| Attribute | Description |
|---|---|
| `id` | Unique character identifier |
| `name` | Character name |
| `height` | Character height in centimeters |
| `birth_year` | Character birth year |

Example:

```javascript
{
  id: 1,
  name: 'Luke Skywalker',
  height: '172',
  birth_year: '19BBY',
}
```

Notice that height values are stored as strings. You must convert them into numbers when performing numerical comparisons and sorting.

## 7. Exercise Instructions

### Part 1 — Calculate Height Categories

**TODO 1**

Complete the `getHeightCategory()` function.

Classify characters according to the following conditions:

| Category | Height |
|---|---|
| Short | Below 150 cm |
| Medium | At least 150 cm and below 180 cm |
| Tall | 180 cm and above |

**Hints:**

- Use `Number()` to convert the height string into a numerical value.
- Use conditional statements to determine the appropriate category.
- Return the category as a string.

For example:

- Yoda (66 cm): Short
- Luke Skywalker (172 cm): Medium
- Darth Vader (202 cm): Tall

### Part 2 — Dynamically Render the Character Table

**TODOs 2–3**

Complete the `CharacterTable` component to display character information dynamically.

The table should contain the following columns:

- ID
- Name
- Height (cm)
- Birth Year
- Height Category

Use the `map()` method to iterate through the data received by the component.

Example syntax:

```jsx
{data.map((character) => (
  <tr key={character.id}>
    {/* Display character information here */}
  </tr>
))}
```

Use the `getHeightCategory()` helper function to calculate the height category for each character.

Remove the placeholder table row after implementing dynamic rendering.

**Important:** Each generated table row should have a unique React `key`.

### Part 3 — Implement React State Management

**TODO 4**

Replace the placeholder variables with React state declarations.

You will need three state variables:

| State variable | Initial value | Purpose |
|---|---|---|
| `searchTerm` | Empty string | Stores the search input |
| `heightCategory` | `'All'` | Stores the selected category |
| `sortBy` | `'default'` | Stores the selected sorting option |

The `useState()` hook allows React components to store and update values.

Example:

```jsx
const [value, setValue] = useState('');
```

When the state changes, React re-renders the component and updates the user interface.

### Part 4 — Implement Character Search

**TODOs 5 and 11**

Implement a search feature that allows users to find characters by name.

The search should:

- Be case-insensitive.
- Support partial name matching.
- Ignore leading and trailing spaces.
- Update the table as the user types.

**Hints:**

Use the following JavaScript methods:

- `filter()` to select matching characters.
- `toLowerCase()` to perform case-insensitive comparisons.
- `trim()` to remove unnecessary spaces.
- `includes()` to check for partial matches.

Connect the search input to React state using the `value` and `onChange` attributes.

Example:

```jsx
<input
  value={value}
  onChange={(event) => setValue(event.target.value)}
/>
```

Replace the existing `defaultValue` attribute with `value`.

Searching for `skywalker` should display Luke Skywalker and Anakin Skywalker.

### Part 5 — Implement Height Category Filtering

**TODOs 6 and 12**

Implement the height category dropdown functionality.

The dropdown should contain the following options:

- All Categories
- Short
- Medium
- Tall

Use the `getHeightCategory()` helper function to determine whether a character belongs to the selected category.

When All Categories is selected, characters from every height category should be included.

The search and category filter should work together.

**Hint:** Use the logical AND operator (`&&`) to combine the search and category conditions.

Connect the dropdown to React state using `value` and `onChange`.

The expected number of characters in each category is:

| Category | Character count |
|---|---:|
| All | 20 |
| Short | 3 |
| Medium | 9 |
| Tall | 8 |

### Part 6 — Implement Sorting

**TODOs 7–9 and 13**

Implement sorting functionality using the Sort By dropdown.

The application should support:

| Sorting option | Expected behavior |
|---|---|
| Default Order | Original dataset order |
| Name (A–Z) | Alphabetical ascending |
| Name (Z–A) | Alphabetical descending |
| Height (Low to High) | Shortest to tallest |
| Height (High to Low) | Tallest to shortest |

Before sorting, create a copy of the filtered array using the spread operator.

Example:

```javascript
const copiedArray = [...originalArray];
```

The JavaScript `sort()` method modifies an array in place. Creating a copy prevents unintended changes to the original data.

**Alphabetical sorting hint:**

Use `localeCompare()` to compare strings.

```javascript
items.sort((a, b) => a.name.localeCompare(b.name));
```

**Numerical sorting hint:**

Convert string values into numbers before comparing them.

```javascript
items.sort((a, b) => Number(a.height) - Number(b.height));
```

Reverse the comparison order to implement descending sorting.

Connect the sorting dropdown to React state using `value` and `onChange`.

Sorting should be applied to the filtered results rather than the entire dataset.

### Part 7 — Implement Reset Functionality

**TODO 10**

Complete the `handleReset()` function.

When the Reset Filters button is clicked:

- Clear the search input.
- Restore the height category to All Categories.
- Restore sorting to Default Order.
- Display all 20 characters in their original order.

Use the state setter functions to restore the initial values.

The reset functionality requires the search input and dropdown menus to be controlled React components.

### Part 8 — Display the Matching Record Count

**TODO 14**

Replace the placeholder record count with a dynamic value.

The application should display the number of matching characters and the total number of characters.

For example:

```text
Showing 3 of 20 characters
```

The count should update automatically whenever the user changes the search or category filter.

Use the length of the processed array and the original dataset to calculate these values.

### Part 9 — Implement Conditional Rendering

**TODO 15**

When no characters match the selected criteria, display a meaningful message instead of an empty table.

Expected message:

> No characters found. Try changing your search or filter criteria.

Use conditional rendering to determine whether the table or the message should be displayed.

Example syntax:

```jsx
{condition ? (
  <Component />
) : (
  <p>No results found.</p>
)}
```

Use Bootstrap alert classes to style the message.


##  Expected Final Output

The completed application should include:

- A responsive page layout.
- A character search input.
- A height category dropdown.
- A sorting dropdown.
- A Reset Filters button.
- A dynamic character count.
- A responsive character data table.
- A no-results message when appropriate.

### Completed Application

![Completed application](images/final-output.png)

### Search Functionality

![Character search](images/search-output.png)

### Height Category Filtering

![Height category filtering](images/filter-output.png)

### Sorting Functionality

![Character sorting](images/sorting-output.png)

### No Matching Records

![No matching records](images/no-results-output.png)



## References

- [React — Rendering Lists](https://react.dev/learn/rendering-lists)
- [React — State: A Component's Memory](https://react.dev/learn/state-a-components-memory)
- [React — Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [React — Input Component](https://react.dev/reference/react-dom/components/input)
- [React — Select Component](https://react.dev/reference/react-dom/components/select)
- [React — Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)
- [MDN — Array.map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [MDN — Array.filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [MDN — Array.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [Bootstrap — Tables](https://getbootstrap.com/docs/5.3/content/tables/)
- [Bootstrap — Forms](https://getbootstrap.com/docs/5.3/forms/overview/)
- [Bootstrap — Grid System](https://getbootstrap.com/docs/5.3/layout/grid/)