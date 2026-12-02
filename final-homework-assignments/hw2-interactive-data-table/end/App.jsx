const { useState } = React;
function getHeightCategory(height) {
  const numericHeight = Number(height);

  if (numericHeight < 150) {
    return 'Short';
  }

  if (numericHeight < 180) {
    return 'Medium';
  }

  return 'Tall';
}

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
          {data.map((character) => (
            <tr key={character.id}>
              <td>{character.id}</td>
              <th scope="row">{character.name}</th>
              <td>{character.height}</td>
              <td>{character.birth_year}</td>
              <td>{getHeightCategory(character.height)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [heightCategory, setHeightCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Filter characters based on search and height category
  const filteredCharacters = characters.filter((character) => {
    const matchesSearch = character.name.toLowerCase().includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      heightCategory === 'All' || getHeightCategory(character.height) === heightCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort the filtered characters
  const sortedCharacters = [...filteredCharacters];

  switch (sortBy) {
    case 'name-asc':
      sortedCharacters.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case 'name-desc':
      sortedCharacters.sort((a, b) => b.name.localeCompare(a.name));
      break;

    case 'height-asc':
      sortedCharacters.sort((a, b) => Number(a.height) - Number(b.height));
      break;

    case 'height-desc':
      sortedCharacters.sort((a, b) => Number(b.height) - Number(a.height));
      break;

    default:
      break;
  }

  // Reset all search, filter and sorting controls
  function handleReset() {
    setSearchTerm('');
    setHeightCategory('All');
    setSortBy('default');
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

              <input
                type="search"
                id="characterSearch"
                className="form-control"
                placeholder="Enter character name..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            {/* Height Category Filter */}
            <div className="col-12 col-md-4">
              <label htmlFor="heightCategory" className="form-label">
                Height Category
              </label>

              <select
                id="heightCategory"
                className="form-select"
                value={heightCategory}
                onChange={(event) => setHeightCategory(event.target.value)}
              >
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

              <select
                id="sortBy"
                className="form-select"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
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

          <p className="text-muted" role="status">
            Showing {sortedCharacters.length} of {characters.length} characters
          </p>

          {sortedCharacters.length > 0 ? (
            <CharacterTable data={sortedCharacters} />
          ) : (
            <div className="alert alert-info mb-0">
              No characters found. Try changing your search or filter criteria.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
