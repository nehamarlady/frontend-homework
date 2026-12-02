function KPICard({ title, value, description, color }) {
  return (
    <section className="card shadow-sm h-100">
      <div className="card-body">
        {/* TODO 1: Display the title using the title prop */}

        <h2 className="h6 text-muted">Metric Title</h2>

        {/* TODO 2: Display the value and apply the color prop dynamically */}

        <p className="display-6 fw-bold mb-2">0</p>

        {/* TODO 3: Display the description using the description prop */}

        <p className="text-muted small mb-0">
          Metric description
        </p>
      </div>
    </section>
  );
}

function StatusBadge({ isAvailable }) {
  // TODO 4: Determine the Bootstrap badge class
  // based on the isAvailable prop.

  const badgeClass = 'text-bg-secondary';

  // TODO 5: Display Available or Missing
  // based on the isAvailable prop.

  const statusText = 'Status';

  return (
    <span className={`badge ${badgeClass}`}>
      {statusText}
    </span>
  );
}

function DataCompleteness({ data }) {
  // TODO 6: Calculate the total number of characters.

  const totalCharacters = 0;

  // TODO 7: Calculate the number of known birth years
  // using the filter() method.

  const knownBirthYears = 0;

  // TODO 8: Calculate the number of unknown birth years.

  const unknownBirthYears = 0;

  // TODO 9: Calculate the completeness percentage.
  // Handle the case where the dataset is empty.

  const completenessPercentage = 0;

  return (
    <section className="card shadow-sm mb-4">
      <div className="card-body">
        <h2 className="h5">Data Completeness</h2>

        <p className="text-muted">
          Birth year information availability across the dataset.
        </p>

        <div className="d-flex justify-content-between mb-2">
          <span>Known Birth Years</span>

          {/* TODO 10: Display the calculated percentage
              rounded to one decimal place. */}

          <span className="fw-bold">0.0%</span>
        </div>

        {/* Progress Bar */}
        <div
          className="progress"
          role="progressbar"
          aria-label="Birth year data completeness"
          aria-valuenow={0}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {/* TODO 11: Set the progress bar width dynamically
              and update aria-valuenow above. */}

          <div
            className="progress-bar bg-success"
            style={{
              width: '0%',
            }}
          />
        </div>

        <hr />

        {/* Completeness Statistics */}
        <div className="row text-center">
          <div className="col-6">
            <p className="fs-3 fw-bold text-success mb-1">
              {knownBirthYears}
            </p>

            <p className="text-muted mb-2">
              Known Birth Years
            </p>

            {/* TODO 12: Render StatusBadge with the
                appropriate Boolean prop. */}
          </div>

          <div className="col-6">
            <p className="fs-3 fw-bold text-danger mb-1">
              {unknownBirthYears}
            </p>

            <p className="text-muted mb-2">
              Unknown Birth Years
            </p>

            {/* TODO 13: Render StatusBadge with the
                appropriate Boolean prop. */}
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  // TODO 14: Calculate the total number of characters.

  const totalCharacters = 0;

  // TODO 15: Calculate the total height using reduce().
  // Convert character heights from strings to numbers.

  const totalHeight = 0;

  // TODO 16: Calculate the average height.
  // Round the result to one decimal place.
  // Handle the case where the dataset is empty.

  const averageHeight = '0.0';

  // TODO 17: Find the tallest character using reduce().

  const tallestCharacter = null;

  return (
    <main className="container py-4">
      <header className="text-center mb-4">
        <h1>Star Wars Character Dashboard</h1>

        <p className="text-muted">
          Explore key metrics and character data insights.
        </p>
      </header>

      {/* KPI Cards */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          {/* TODO 18: Render KPICard with the appropriate
              props for total characters. */}

          <KPICard />
        </div>

        <div className="col-12 col-md-4">
          {/* TODO 19: Render KPICard with the appropriate
              props for average height. */}

          <KPICard />
        </div>

        <div className="col-12 col-md-4">
          {/* TODO 20: Render KPICard with the appropriate
              props for the tallest character. */}

          <KPICard />
        </div>
      </div>

      {/* Data Completeness Widget */}

      {/* TODO 21: Pass the characters dataset to
          the DataCompleteness component. */}

      <DataCompleteness data={[]} />
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);