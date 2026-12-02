# HW3 — Dashboard Widgets

## 1. Overview

In this exercise, you will build a Star Wars Character Dashboard using React, JavaScript, and Bootstrap.

You will create reusable dashboard components to display key performance indicators (KPIs), data completeness statistics, progress bars, and status badges.

Unlike the previous exercises, which focused on data visualization and interactive tables, this exercise focuses on React component reusability, props, component composition, and dynamic styling.

The concepts introduced in this exercise will help you create reusable dashboard widgets for your final project.

## 2. Learning Objectives

After completing this exercise, you should be able to:

- Create reusable React components.
- Pass and receive data using props.
- Reuse components with different property values.
- Compose larger components using smaller components.
- Calculate summary statistics using `reduce()` and `filter()`.
- Calculate percentages dynamically.
- Implement conditional styling using ternary operators.
- Apply dynamic CSS classes and inline styles in JSX.
- Create dashboard widgets using Bootstrap.
- Implement responsive layouts and basic accessibility features.


## 5. Getting Started

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Navigate to `hw3-dashboard-widgets/starter/index.html`.
4. Right-click the file and select **Open with Live Server**.
5. Open `starter/App.jsx`.
6. Complete the TODO sections by following the exercise instructions.

The starter application provides the dashboard layout, component definitions, Bootstrap styling, and placeholder values.

Your task is to implement the component functionality and dynamic data calculations.

### Starter Application

![Starter application](images/starter-output.png)

## 6. Understanding the Dataset

The dataset is provided in `data/02-data.js` and contains 20 Star Wars characters.

Each character contains the following attributes:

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

Important considerations:

- Character heights are stored as strings and must be converted into numbers before performing calculations.
- Characters with missing birth year information have a `birth_year` value of `'unknown'`.
- All dashboard metrics should be calculated from the dataset rather than hardcoded.

## 7. Understanding the React Component Structure

The dashboard consists of four React components.

| Component | Responsibility |
|---|---|
| `App` | Main dashboard layout and KPI calculations |
| `KPICard` | Reusable component for displaying individual metrics |
| `DataCompleteness` | Displays completeness statistics and a progress bar |
| `StatusBadge` | Displays a status label with conditional styling |

The component hierarchy is shown below:

```text
App
├── KPICard — Total Characters
├── KPICard — Average Height
├── KPICard — Tallest Character
└── DataCompleteness
    ├── Progress Bar
    ├── StatusBadge — Available
    └── StatusBadge — Missing
```

Notice that the same `KPICard` component is reused three times, while the `StatusBadge` component is reused twice.

This approach reduces code duplication and makes the application easier to maintain.

## 8. Exercise Instructions

### Part 1 — Implement the Reusable KPI Card

**TODOs 1–3**

Complete the `KPICard` component to display information received through props.

The component accepts four props:

| Prop | Purpose |
|---|---|
| `title` | Name of the metric |
| `value` | Metric value |
| `description` | Additional information about the metric |
| `color` | Bootstrap text color |

#### TODO 1 — Display the title

Replace the placeholder heading with the value received through the `title` prop.

Use JSX expressions to display JavaScript values.

Example:

```jsx
<h2>{title}</h2>
```

#### TODO 2 — Display the metric value

Replace the placeholder value with the `value` prop.

Use a template literal to dynamically apply the Bootstrap text color.

Example:

```jsx
className={`text-${color}`}
```

Preserve the existing Bootstrap typography and spacing classes.

#### TODO 3 — Display the description

Replace the placeholder description with the value received through the `description` prop.

The completed component should be reusable without modifying its internal implementation.

### Part 2 — Implement the Reusable Status Badge

**TODOs 4–5**

Complete the `StatusBadge` component.

The component receives a Boolean prop named `isAvailable`.

| Prop value | Badge text | Bootstrap class |
|---|---|---|
| `true` | Available | `text-bg-success` |
| `false` | Missing | `text-bg-warning` |

#### TODO 4 — Determine the badge class

Use a ternary operator to select the appropriate Bootstrap class.

The general syntax of a ternary operator is:

```javascript
condition ? valueIfTrue : valueIfFalse;
```

#### TODO 5 — Determine the badge text

Use another ternary operator to display either Available or Missing.

The badge should communicate its status through both text and color.

### Part 3 — Calculate Data Completeness

**TODOs 6–9**

Complete the calculations inside the `DataCompleteness` component.

The component receives the character dataset through its `data` prop.

#### TODO 6 — Calculate the total number of characters

Use the array's `length` property.

#### TODO 7 — Calculate known birth years

Use the `filter()` method to select characters whose birth year is not equal to `'unknown'`.

Use the length of the filtered array to determine the number of matching characters.

Example syntax:

```javascript
const matchingItems = data.filter(
  (item) => /* condition */
);
```

#### TODO 8 — Calculate unknown birth years

Subtract the number of known birth years from the total number of characters.

#### TODO 9 — Calculate the completeness percentage

Use the following formula:

```text
Completeness Percentage =
(Known Birth Years / Total Characters) × 100
```

Handle the case where the dataset is empty to prevent division by zero.

The expected results are:

| Metric | Expected value |
|---|---:|
| Total characters | 20 |
| Known birth years | 18 |
| Unknown birth years | 2 |
| Data completeness | 90% |

### Part 4 — Implement the Data Completeness Widget

**TODOs 10–13**

#### TODO 10 — Display the completeness percentage

Replace the placeholder percentage with the calculated value.

Use `toFixed(1)` to display the percentage to one decimal place.

Example:

```javascript
percentage.toFixed(1);
```

The expected displayed value is `90.0%`.

#### TODO 11 — Update the progress bar dynamically

Set the progress bar width using the calculated completeness percentage.

React supports inline styling through the `style` attribute.

Example:

```jsx
style={{
  width: `${percentage}%`,
}}
```

Also update the `aria-valuenow` attribute to reflect the calculated percentage.

Preserve the following accessibility attributes:

- `role="progressbar"`
- `aria-label`
- `aria-valuemin`
- `aria-valuemax`

#### TODO 12 — Display the Available status badge

Render the `StatusBadge` component below the known birth year count.

Pass a Boolean value of `true` to the component.

#### TODO 13 — Display the Missing status badge

Render the same `StatusBadge` component below the unknown birth year count.

Pass a Boolean value of `false` to the component.

The same component should produce different outputs depending on the prop it receives.

### Part 5 — Calculate Dashboard KPI Metrics

**TODOs 14–17**

Complete the metric calculations inside the `App` component.

The dashboard should display three KPIs:

- Total Characters
- Average Height
- Tallest Character

#### TODO 14 — Calculate the total number of characters

Use the length of the original `characters` array.

#### TODO 15 — Calculate the total height

Use the `reduce()` method to calculate the sum of all character heights.

The `reduce()` method processes an array and returns a single accumulated value.

Example:

```javascript
const total = numbers.reduce(
  (sum, number) => sum + number,
  0,
);
```

Remember to convert character heights from strings into numbers using `Number()`.

#### TODO 16 — Calculate the average height

Divide the total height by the total number of characters.

Format the result to one decimal place using `toFixed(1)`.

Handle the case where the dataset is empty.

#### TODO 17 — Find the tallest character

Use the `reduce()` method to identify the character with the greatest height.

Unlike the total height calculation, this operation should return the entire character object.

This allows the dashboard to display both the character's height and name.

Hints:

- Use `null` as the initial accumulator value.
- Compare the current character's numerical height with the tallest character found so far.
- Return the character with the greater height.
- Handle the initial `null` value before accessing its properties.

The tallest character in the dataset is Chewbacca, with a height of 228 cm.

### Part 6 — Connect the Dashboard Components

**TODOs 18–21**

#### TODO 18 — Display the Total Characters KPI

Render the `KPICard` component with the following information:

| Prop | Value |
|---|---|
| `title` | Total Characters |
| `value` | Calculated character count |
| `description` | Characters in dataset |
| `color` | primary |

#### TODO 19 — Display the Average Height KPI

Reuse the same `KPICard` component.

| Prop | Value |
|---|---|
| `title` | Average Height |
| `value` | Calculated average height followed by cm |
| `description` | Across all characters |
| `color` | success |

#### TODO 20 — Display the Tallest Character KPI

Reuse the `KPICard` component again.

| Prop | Value |
|---|---|
| `title` | Tallest Character |
| `value` | Tallest character's height followed by cm |
| `description` | Tallest character's name |
| `color` | danger |

If the dataset is empty, display `N/A` and an appropriate description instead.

#### TODO 21 — Connect the Data Completeness Component

Replace the empty array passed to `DataCompleteness` with the original character dataset.

This allows the component to calculate its statistics from the supplied data.

## 9. Understanding Component Reusability

React components allow developers to divide an application into smaller, reusable pieces.

Instead of creating three separate components for the KPI cards, we create one component and pass different values through props.

For example:

```jsx
<KPICard
  title="Total Products"
  value={50}
  description="Products in inventory"
  color="primary"
/>

<KPICard
  title="Total Orders"
  value={25}
  description="Orders received"
  color="success"
/>
```

Both cards use the same component implementation but display different information.

Similarly, the `StatusBadge` component can be reused wherever a Boolean availability status needs to be displayed.

This pattern is useful when developing dashboards containing multiple widgets with consistent layouts.



## 11. Responsive Design and Accessibility

The starter files provide Bootstrap classes and custom CSS for responsive layouts.

Verify that:

- The three KPI cards appear side by side on medium and larger screens.
- The KPI cards stack vertically on smaller screens.
- The progress bar adjusts to the available screen width.
- Status badges contain meaningful text rather than relying only on color.
- The progress bar includes appropriate ARIA attributes.
- The application respects reduced-motion preferences.
- The application does not cause unnecessary horizontal page scrolling.

Use the browser's Developer Tools to test different screen sizes.

## 12. Expected Final Output

The completed dashboard should contain:

- Three reusable KPI cards.
- Dynamically calculated summary metrics.
- A data completeness widget.
- A dynamic progress bar.
- Known and unknown birth year counts.
- Reusable Available and Missing status badges.
- A responsive dashboard layout.

### Completed Dashboard

![Completed dashboard](images/final-output.png)



##  References

- [React — Your First Component](https://react.dev/learn/your-first-component)
- [React — Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [React — Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [React — JavaScript in JSX with Curly Braces](https://react.dev/learn/javascript-in-jsx-with-curly-braces)
- [React — Conditional Rendering](https://react.dev/learn/conditional-rendering)
- [MDN — Array.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [MDN — Array.filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [Bootstrap — Cards](https://getbootstrap.com/docs/5.3/components/card/)
- [Bootstrap — Progress](https://getbootstrap.com/docs/5.3/components/progress/)
- [Bootstrap — Badges](https://getbootstrap.com/docs/5.3/components/badge/)
- [Bootstrap — Grid System](https://getbootstrap.com/docs/5.3/layout/grid/)