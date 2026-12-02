# Dashboard Development — Homework Assignments

## Overview

These homework assignments are designed to help students develop the fundamental skills required to build interactive, data-driven web applications and dashboards.

The exercises introduce students to data visualization, interactive data tables, reusable React components, data analysis, and data quality management.

Each assignment focuses on a different aspect of dashboard development, allowing students to gradually build the knowledge and technical skills required for their final dashboard project.

Each exercise includes:

- **Starter Code:** A starting point for implementing the required functionalities.
- **End Code:** A reference implementation of the completed exercise.
- **README:** A problem statement, instructions for solving the exercise, and learning objectives.

---

## HW1 — Data Visualization

### Problem Statement

Data visualization helps users understand and interpret large amounts of information through graphical representations.

In this exercise, students will work with a Star Wars character dataset and create interactive charts using React and Chart.js.

Students will create a bar chart to compare character heights and a doughnut chart to visualize the distribution of characters across different height categories.

The exercise focuses on transforming raw data into meaningful and interactive visual representations.

### Technologies Used

- HTML
- JavaScript
- React
- Chart.js
- Bootstrap

### Topics and Concepts Learned

- Introduction to data visualization
- React functional components
- React hooks: `useEffect()` and `useRef()`
- Integrating Chart.js with React
- Creating bar charts and doughnut charts
- Transforming datasets into chart-compatible formats
- Categorizing and aggregating data
- Configuring chart titles, axes, legends, and tooltips
- Managing chart instances and cleanup
- Creating responsive data visualizations

[View HW1 Exercise](./hw1-data-visualization/README.md)

---

## HW2 — Interactive Data Table

### Problem Statement

Dashboards frequently display large datasets in tabular formats. Users should be able to search, filter, and sort information to find relevant records efficiently.

In this exercise, students will create an interactive data table using React and the provided Star Wars character dataset.

Students will implement search functionality, category-based filtering, sorting, result counts, and a reset mechanism to restore the original table view.

The exercise focuses on managing user interactions and dynamically updating the displayed data.

### Technologies Used

- HTML
- JavaScript
- React
- Bootstrap

### Topics and Concepts Learned

- Dynamic data rendering in React
- React state management using `useState()`
- Event handling in React
- Controlled input components
- Search functionality
- Category-based data filtering
- Ascending and descending sorting
- JavaScript array methods: `map()`, `filter()`, and `sort()`
- Conditional rendering
- Displaying dynamic result counts
- Handling empty search results
- Responsive and accessible table design

[View HW2 Exercise](./hw2-interactive-data-table/README.md)

---

## HW3 — Dashboard Widgets

### Problem Statement

Dashboards use widgets to present important information in a concise and easily understandable format.

In this exercise, students will create reusable dashboard components to display key performance indicators (KPIs), data completeness, and data availability.

Students will calculate the total number of characters, average character height, and tallest character from the provided dataset. They will also calculate data completeness and represent it using a progress bar.

The exercise focuses on component reusability and presenting summarized information effectively.

### Technologies Used

- HTML
- JavaScript
- React
- Bootstrap

### Topics and Concepts Learned

- Component-based architecture
- Creating reusable React components
- Passing data through React props
- Component composition
- Key Performance Indicators (KPIs)
- Data aggregation and summary statistics
- Calculating totals, averages, and maximum values
- Calculating percentages
- Creating dashboard cards
- Creating progress bars
- Creating reusable status badges
- Conditional rendering
- Responsive dashboard layouts

[View HW3 Exercise](./hw3-dashboard-widgets/README.md)

---

## HW4 — Data Handling and Data Quality

### Problem Statement

Real-world datasets often contain missing values, invalid records, duplicate entries, inconsistent data types, and formatting issues.

Before displaying information in a dashboard, it is important to ensure that the underlying data is accurate, consistent, and reliable.

In this exercise, students will work with a modified Star Wars character dataset containing intentional data quality issues.

Students will identify missing and invalid values, remove duplicate records, normalize the dataset, and generate a data quality summary without modifying the original dataset.

Unlike the previous exercises, this assignment focuses entirely on JavaScript-based data processing and runs directly in the terminal using Node.js.

### Technologies Used

- JavaScript (ES6+)
- Node.js
- CommonJS Modules

### Topics and Concepts Learned

- Data cleaning and preprocessing
- Data quality assessment
- Missing value detection
- Numeric and date validation
- Regular expressions
- JavaScript Date objects
- Data type conversion
- String manipulation
- Duplicate detection using `Set`
- JavaScript array methods: `map()`, `filter()`, and `reduce()`
- Data normalization
- Data immutability
- Object manipulation using the spread operator
- Classifying valid, incomplete, and invalid records
- Generating data quality summaries
- Importing and exporting JavaScript modules
- Executing JavaScript using Node.js

[View HW4 Exercise](./hw4-data-handling/README.md)

---

## Assignment Summary

| Assignment | Focus Area | Technologies |
| --- | --- | --- |
| HW1 — Data Visualization | Charts and graphical representation of data | React, Chart.js, Bootstrap |
| HW2 — Interactive Data Table | Searching, filtering, sorting, and user interaction | React, JavaScript, Bootstrap |
| HW3 — Dashboard Widgets | Reusable components, KPIs, and summary statistics | React, JavaScript, Bootstrap |
| HW4 — Data Handling and Data Quality | Data validation, cleaning, normalization, and analysis | JavaScript, Node.js |


---

## Overall Learning Outcomes

After completing these four assignments, students will be able to:

- Build interactive frontend applications using React.
- Create meaningful and responsive data visualizations.
- Implement dynamic search, filtering, and sorting functionalities.
- Manage application state and user interactions.
- Design reusable dashboard components.
- Calculate and display key performance indicators.
- Analyze and summarize datasets.
- Identify and handle missing, invalid, and duplicate data.
- Clean and normalize datasets without modifying the original data.
- Apply JavaScript data processing techniques to real-world applications.
- Combine individual dashboard features into a complete data-driven application.

