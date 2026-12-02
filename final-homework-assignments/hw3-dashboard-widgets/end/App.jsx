function KPICard({ title, value, description, color }) {
  return (
    <section className="card shadow-sm h-100">
      <div className="card-body">
        <h2 className="h6 text-muted">{title}</h2>

        <p className={`display-6 fw-bold text-${color} mb-2`}>{value}</p>

        <p className="text-muted small mb-0">{description}</p>
      </div>
    </section>
  );
}

function StatusBadge({ isAvailable }) {
  const badgeClass = isAvailable ? 'text-bg-success' : 'text-bg-warning';

  const statusText = isAvailable ? 'Available' : 'Missing';

  return <span className={`badge ${badgeClass}`}>{statusText}</span>;
}

function DataCompleteness({ data }) {
  const totalCharacters = data.length;

  const knownBirthYears = data.filter((character) => character.birth_year !== 'unknown').length;

  const unknownBirthYears = totalCharacters - knownBirthYears;

  const completenessPercentage =
    totalCharacters > 0 ? (knownBirthYears / totalCharacters) * 100 : 0;

  return (
    <section className="card shadow-sm mb-4">
      <div className="card-body">
        <h2 className="h5">Data Completeness</h2>

        <p className="text-muted">Birth year information availability across the dataset.</p>

        <div className="d-flex justify-content-between mb-2">
          <span>Known Birth Years</span>

          <span className="fw-bold">{completenessPercentage.toFixed(1)}%</span>
        </div>

        {/* Progress Bar */}
        <div
          className="progress"
          role="progressbar"
          aria-label="Birth year data completeness"
          aria-valuenow={completenessPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-bar bg-success"
            style={{
              width: `${completenessPercentage}%`,
            }}
          />
        </div>

        <hr />

        {/* Completeness Statistics */}
        <div className="row text-center">
          <div className="col-6">
            <p className="fs-3 fw-bold text-success mb-1">{knownBirthYears}</p>

            <p className="text-muted mb-2">Known Birth Years</p>

            <StatusBadge isAvailable />
          </div>

          <div className="col-6">
            <p className="fs-3 fw-bold text-danger mb-1">{unknownBirthYears}</p>

            <p className="text-muted mb-2">Unknown Birth Years</p>

            <StatusBadge isAvailable={false} />
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  // Calculate total characters
  const totalCharacters = characters.length;

  // Calculate total height
  const totalHeight = characters.reduce((sum, character) => sum + Number(character.height), 0);

  // Calculate average height
  const averageHeight = totalCharacters > 0 ? (totalHeight / totalCharacters).toFixed(1) : '0.0';

  // Find the tallest character
  const tallestCharacter = characters.reduce((tallest, character) => {
    if (!tallest || Number(character.height) > Number(tallest.height)) {
      return character;
    }

    return tallest;
  }, null);

  return (
    <main className="container py-4">
      <header className="text-center mb-4">
        <h1>Star Wars Character Dashboard</h1>

        <p className="text-muted">Explore key metrics and character data insights.</p>
      </header>

      {/* KPI Cards */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <KPICard
            title="Total Characters"
            value={totalCharacters}
            description="Characters in dataset"
            color="primary"
          />
        </div>

        <div className="col-12 col-md-4">
          <KPICard
            title="Average Height"
            value={`${averageHeight} cm`}
            description="Across all characters"
            color="success"
          />
        </div>

        <div className="col-12 col-md-4">
          <KPICard
            title="Tallest Character"
            value={tallestCharacter ? `${tallestCharacter.height} cm` : 'N/A'}
            description={tallestCharacter ? tallestCharacter.name : 'No characters available'}
            color="danger"
          />
        </div>
      </div>

      {/* Data Completeness Widget */}
      <DataCompleteness data={characters} />
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
