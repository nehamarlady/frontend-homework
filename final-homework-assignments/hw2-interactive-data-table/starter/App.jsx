const { useState } = React;

/**
 * Determines the height category of a character.
 */
function getHeightCategory(height) {
  // TODO 1: Convert the height into a number.
  // Return the appropriate height category.
  //
  // Short: below 150 cm
  // Medium: 150–179 cm
  // Tall: 180 cm and above

  return 'Not calculated';
}

/**
 * Displays character information in a responsive table.
 */
function CharacterTable({ data }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle mb-0">
        <caption className="visually-hidden">Star Wars character information</caption>

        <thead className="table-dark">
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Height (cm)</th>
            <th scope="col">Birth Year</th>
            <th scope="col">Height Category</th>
          </tr>
        </thead>

        <tbody>
          {/* TODO 2: Use map() to dynamically render
              a table row for each character. */}

          {/* TODO 3: Display the character's height
              category using getHeightCategory(). */}

          {/* Remove this placeholder row after
              implementing dynamic table rendering. */}
          <tr>
            <td colSpan={5} className="text-center text-muted">
              Character data will appear here.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function App() {
  // TODO 4: Replace these placeholder variables
  // with React useState() declarations.

  const searchTerm = '';
  const heightCategory = 'All';
  const sortBy = 'default';

  // TODO 5: Implement case-insensitive character
  // name searching using filter().

  // TODO 6: Implement height category filtering.
  // Combine the search and category conditions.

  const filteredCharacters = characters;

  // TODO 7: Create a copy of the filtered array
  // to avoid modifying the original dataset.

  const sortedCharacters = filteredCharacters;

  // TODO 8: Implement alphabetical sorting
  // using localeCompare().

  // TODO 9: Implement numerical height sorting.
  // Convert height strings into numbers.

  function handleReset() {
    // TODO 10: Reset search, category and sorting
    // state variables to their initial values.
  }

  return (
    <main className="container py-4">
      <header className="text-center mb-4">
        <h1>Star Wars Character Directory</h1>

        <p className="text-muted">Search, filter and explore Star Wars character data.</p>
      </header>

      {/* Search, Filter and Sorting Controls */}
      <section className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5">Search and Filter</h2>

          <div className="row g-3">
            {/* Search Input */}
            <div className="col-12 col-md-4">
              <label htmlFor="characterSearch" className="form-label">
                Search by character name
              </label>

              {/* TODO 11: Connect the search input
                  to React state using onChange. */}

              <input
                type="search"
                id="characterSearch"
                className="form-control"
                placeholder="Enter character name..."
                defaultValue={searchTerm}
              />
            </div>

            {/* Height Category Filter */}
            <div className="col-12 col-md-4">
              <label htmlFor="heightCategory" className="form-label">
                Height Category
              </label>

              {/* TODO 12: Connect the category dropdown
                  to React state using onChange. */}

              <select id="heightCategory" className="form-select" defaultValue={heightCategory}>
                <option value="All">All Categories</option>

                <option value="Short">Short (below 150 cm)</option>

                <option value="Medium">Medium (150–179 cm)</option>

                <option value="Tall">Tall (180 cm and above)</option>
              </select>
            </div>

            {/* Sorting Dropdown */}
            <div className="col-12 col-md-4">
              <label htmlFor="sortBy" className="form-label">
                Sort By
              </label>

              {/* TODO 13: Connect the sorting dropdown
                  to React state using onChange. */}

              <select id="sortBy" className="form-select" defaultValue={sortBy}>
                <option value="default">Default Order</option>

                <option value="name-asc">Name (A–Z)</option>

                <option value="name-desc">Name (Z–A)</option>

                <option value="height-asc">Height (Low to High)</option>

                <option value="height-desc">Height (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Reset Button */}
          <div className="d-flex justify-content-end mt-3">
            <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
              Reset Filters
            </button>
          </div>
        </div>
      </section>

      {/* Character Data */}
      <section className="card shadow-sm">
        <div className="card-body">
          <h2 className="h5">Character Data</h2>

          {/* TODO 14: Display the number of matching
              characters and total characters dynamically. */}

          <p className="text-muted" role="status">
            Showing 0 of {characters.length} characters
          </p>

          {/* TODO 15: Use conditional rendering to display
              either the character table or a no-results
              message when no characters match. */}

          <CharacterTable data={sortedCharacters} />
        </div>
      </section>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
