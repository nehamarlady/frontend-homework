# HW1 – Data Visualization with React and Chart.js

## 1. Overview

In this exercise, you will build an interactive data visualization dashboard using React, Chart.js, and Bootstrap.

You will work with a provided Star Wars character dataset to create visualizations that help users understand and analyze character heights.


## 2. Learning Objectives

After completing this exercise, you should be able to:

- Create reusable React components.
- Pass data between components using props.
- Use the React `useEffect` and `useRef` hooks.
- Transform data using JavaScript array methods such as `map()` and `filter()`.
- Integrate Chart.js into a React application.
- Create bar and doughnut charts.
- Customize chart titles, legends, colors, axis labels, and tooltips.
- Create responsive visualizations using Bootstrap.
- Apply basic accessibility practices to charts.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Custom styling |
| JavaScript | Data processing and application logic |
| React | Component-based UI development |
| Chart.js | Interactive data visualization |
| Bootstrap | Responsive layout and styling |
| Babel | Browser-based JSX transformation |


### Running the Application

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Navigate to `hw1-data-visualization/starter/`.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Open `App.jsx` and complete the TODO sections.

React, ReactDOM, Babel, Bootstrap, and Chart.js are loaded through CDN links. No npm installation or build configuration is required.

An internet connection is required to load these libraries.

## 5. Understanding the Dataset

The dataset is provided in `data/02-data.js`.

It contains 20 Star Wars characters. Each character has the following attributes:

| Attribute | Description | Data Type |
|---|---|---|
| `id` | Unique character identifier | Number |
| `name` | Character name | String |
| `height` | Character height in centimeters | String |
| `birth_year` | Character birth year | String |

An example record is shown below:

```javascript
{
  id: 1,
  name: 'Luke Skywalker',
  height: '172',
  birth_year: '19BBY',
}
```

Notice that the height is stored as a string. You will need to convert it into a number before performing numerical calculations.

## 6. Exercise 1 – Character Height Bar Chart

Create a bar chart that compares the heights of individual Star Wars characters.

### Step 1: Extract Character Names

Complete TODO 1 in the `HeightBarChart` component.

Use the JavaScript `map()` method to extract the name of each character from the dataset.

These names will be used as the labels on the horizontal axis.

**Hint:** The `map()` method creates a new array by applying a function to every element in an existing array.

### Step 2: Extract Character Heights

Complete TODO 2.

Use `map()` to extract character heights and convert each height into a numerical value using `Number()`.

For example:

```javascript
Number('172'); // 172
```

The resulting array will contain the values displayed in the bar chart.

### Step 3: Create the Bar Chart

Complete TODO 3.

Use Chart.js to create a bar chart inside the `useEffect()` hook.

A basic Chart.js configuration follows this structure:

```javascript
const chart = new Chart(canvasRef.current, {
  type: 'bar',
  data: {
    labels: [],
    datasets: [
      {
        label: 'Dataset label',
        data: [],
      },
    ],
  },
  options: {},
});
```

Replace the empty arrays with the character names and numerical heights extracted in the previous steps.

The `canvasRef` provides access to the canvas element where Chart.js renders the visualization.

### Step 4: Customize the Bar Chart

Complete TODO 4.

Configure the chart with the following properties:

- Chart title: Character Height Comparison
- X-axis label: Characters
- Y-axis label: Height (cm)
- Dataset legend
- Custom background color
- Custom border color
- Responsive behavior
- Y-axis starting at zero

Use the Chart.js `options` object to configure the chart.

### Step 5: Customize the Tooltip

Complete TODO 5.

When a user hovers over a bar, the tooltip should display the character's height in centimeters.

Example:

```
Luke Skywalker
Height: 172 cm
```

Use the Chart.js tooltip callback to customize the displayed value.

**Hint:** `context.raw` provides the raw data value associated with the selected bar.

### Step 6: Clean Up the Chart

Complete TODO 6.

React effects can return a cleanup function.

Destroy the Chart.js instance when the component is unmounted or before the effect creates a new chart.

Use the Chart.js `destroy()` method to perform the cleanup.

## 7. Exercise 2 – Character Height Distribution

Create a doughnut chart that displays the distribution of characters across three height categories.

### Step 1: Define Height Categories

Use the following categories:

| Category | Height Range |
|---|---|
| Short | Below 150 cm |
| Medium | 150 cm to below 180 cm |
| Tall | 180 cm and above |

### Step 2: Calculate Category Counts

Complete TODOs 7, 8, and 9 in the `HeightDistributionChart` component.

Use the JavaScript `filter()` method to identify characters belonging to each category.

The `filter()` method returns an array containing elements that satisfy a given condition.

Use the `.length` property to determine the number of characters in each category.

Ensure that:

- Heights are converted into numbers before comparison.
- Each character belongs to exactly one category.
- The sum of all category counts equals the total number of characters in the provided dataset.

### Step 3: Create the Doughnut Chart

Complete TODO 10.

Create a Chart.js instance using the chart type:

```javascript
type: 'doughnut'
```

Use the calculated category counts as the chart data.

### Step 4: Configure Labels and Colors

Complete TODO 11.

Provide three category labels:

- Short (below 150 cm)
- Medium (150–179 cm)
- Tall (180 cm and above)

Assign a different color to each category so that users can distinguish the chart segments.

### Step 5: Customize the Doughnut Chart

Complete TODO 12.

Configure the following properties:

- Chart title: Character Height Distribution
- Legend displayed below the chart
- Responsive behavior
- Appropriate doughnut cutout size
- Visually distinguishable chart segments

### Step 6: Customize the Tooltip

Complete TODO 13.

The tooltip should display both the number of characters and the percentage represented by the selected category.

Calculate the percentage using the following formula:

```
Percentage = (Category Count / Total Characters) × 100
```

Display the percentage to one decimal place.

For example:

```
Short (below 150 cm)
3 characters (15.0%)
```

Handle the possibility of an empty dataset to avoid division by zero.

### Step 7: Clean Up the Chart

Complete TODO 14.

Return a cleanup function from `useEffect()` to destroy the Chart.js instance when necessary.

## 8. Understanding React Hooks

### useRef

The `useRef()` hook provides access to a DOM element.

In this exercise, it is used to reference the canvas element where Chart.js renders a chart.

```javascript
const canvasRef = useRef(null);
```

The reference is attached to the canvas using the `ref` attribute.

### useEffect

The `useEffect()` hook allows React components to synchronize with external libraries and perform side effects.

Chart.js directly manages the canvas element, so chart creation is performed inside `useEffect()`.

The dependency array determines when the effect needs to run again.

The cleanup function prevents multiple Chart.js instances from being attached to the same canvas.

## 9. Responsive Design

The starter application includes a responsive Bootstrap layout and custom CSS.

Verify that:

- Charts appear side by side on extra-large screens.
- Charts stack vertically on smaller screens.
- Charts resize according to their parent containers.
- The application does not introduce unnecessary horizontal scrolling.

Use the browser's Developer Tools and Device Toolbar to test different screen sizes.

## 10. Accessibility

The starter application includes basic accessibility attributes and text summaries.

Ensure that:

- Each chart has a meaningful title.
- Canvas elements retain their descriptive `aria-label` attributes.
- Chart categories have descriptive labels.
- The charts do not rely solely on color to communicate their purpose.
- Text summaries reflect the underlying dataset.

These measures provide basic accessibility support. A complete accessible alternative to interactive canvas charts would require additional implementation.

## 11. Expected Output

The completed dashboard should contain:

- A dataset overview.
- A bar chart comparing individual character heights.
- A doughnut chart showing height distribution.
- Customized chart titles and legends.
- Interactive tooltips.
- Responsive visualizations.
- Text summaries.


## References

- [React Documentation](https://react.dev/)
- [React useEffect](https://react.dev/reference/react/useEffect)
- [React useRef](https://react.dev/reference/react/useRef)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)
- [Chart.js Bar Chart](https://www.chartjs.org/docs/latest/charts/bar.html)
- [Chart.js Doughnut Chart](https://www.chartjs.org/docs/latest/charts/doughnut.html)
- [Chart.js Tooltip Configuration](https://www.chartjs.org/docs/latest/configuration/tooltip.html)
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/)
- [JavaScript Array map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [JavaScript Array filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)