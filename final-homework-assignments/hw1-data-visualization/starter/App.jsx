const { useEffect, useRef } = React;
/**
 * Displays a bar chart comparing individual character heights.
 */
function HeightBarChart({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    // TODO 1: Extract character names using map().
    // TODO 2: Extract character heights using map().
    // Convert the height values from strings to numbers.
    // TODO 3: Create a Chart.js bar chart using canvasRef.
    // TODO 4: Configure the chart title, legend,
    // axis labels, colors and responsive behavior.
    // TODO 5: Customize the tooltip to display height in cm.
    // TODO 6: Return a cleanup function to destroy the chart.
  }, [data]);

  return (
    <>
      <div className="chart-container">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Bar chart comparing Star Wars character heights in centimeters"
        />
      </div>

      <p className="text-muted small mt-3 mb-0">
        This chart compares the heights of {data.length} characters in centimeters.
      </p>
    </>
  );
}

/**
 * Displays a doughnut chart showing character height distribution.
 */
function HeightDistributionChart({ data }) {
  const canvasRef = useRef(null);

  // TODO 7: Calculate the number of short characters.
  // Short: below 150 cm.
  const shortCount = 0;

  // TODO 8: Calculate the number of medium-height characters.
  // Medium: 150–179 cm.
  const mediumCount = 0;

  // TODO 9: Calculate the number of tall characters.
  // Tall: 180 cm and above.
  const tallCount = 0;

  useEffect(() => {
    // TODO 10: Create a Chart.js doughnut chart.
    // TODO 11: Configure the category labels,
    // character counts and segment colors.
    // TODO 12: Configure the chart title, legend
    // and responsive behavior.
    // TODO 13: Customize the tooltip to display
    // the character count and percentage.
    // TODO 14: Return a cleanup function to destroy the chart.
  }, [data, shortCount, mediumCount, tallCount]);

  return (
    <>
      <div className="doughnut-chart-container">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Doughnut chart showing the distribution of character heights"
        />
      </div>

      <p className="text-muted small mt-3 mb-0">
        Height distribution: {shortCount} short, {mediumCount} medium, and {tallCount} tall
        characters.
      </p>
    </>
  );
}

function App() {
  return (
    <main className="container-fluid px-3 px-md-4 py-4">
      <header className="text-center mb-4">
        <h1>Star Wars Character Analytics</h1>

        <p className="text-muted">Explore character data through interactive visualizations.</p>
      </header>

      {/* Dataset Overview */}
      <section className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5">Dataset Overview</h2>

          <p className="text-muted">
            This dataset contains {characters.length} Star Wars characters, including their names,
            heights and birth years. The visualizations below compare character heights and explore
            their distribution across different height categories.
          </p>

          <hr />

          <div className="row text-center">
            <div className="col-4">
              <p className="text-muted mb-1">Characters</p>

              <p className="fs-3 fw-bold mb-0">{characters.length}</p>
            </div>

            <div className="col-4">
              <p className="text-muted mb-1">Attributes</p>

              <p className="fs-3 fw-bold mb-0">{Object.keys(characters[0] || {}).length}</p>
            </div>

            <div className="col-4">
              <p className="text-muted mb-1">Visualizations</p>

              <p className="fs-3 fw-bold mb-0">2</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visualization Grid */}
      <div className="row g-4 align-items-start">
        {/* Bar Chart */}
        <div className="col-12 col-xl-8">
          <section className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Character Heights</h2>

              <p className="text-muted">
                Compare the heights of individual Star Wars characters in centimeters.
              </p>

              <HeightBarChart data={characters} />
            </div>
          </section>
        </div>

        {/* Doughnut Chart */}
        <div className="col-12 col-xl-4">
          <section className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Height Distribution</h2>

              <p className="text-muted">
                Explore how characters are distributed across different height categories.
              </p>

              <HeightDistributionChart data={characters} />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
