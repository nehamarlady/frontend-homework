const { useEffect, useRef } = React;

function HeightBarChart({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const labels = data.map((character) => character.name);

    const heights = data.map((character) => Number(character.height));

    const chart = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Height (cm)',
            data: heights,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgb(54, 162, 235)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Character Height Comparison',
          },
          legend: {
            display: true,
            position: 'top',
          },
          tooltip: {
            callbacks: {
              label(context) {
                return `Height: ${context.raw} cm`;
              },
            },
          },
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Characters',
            },
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Height (cm)',
            },
          },
        },
      },
    });

    // Cleanup the Chart.js instance
    return () => {
      chart.destroy();
    };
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
        This chart compares the heights of {data.length} characters
        in centimeters.
      </p>
    </>
  );
}

function HeightDistributionChart({ data }) {
  const canvasRef = useRef(null);

  const shortCount = data.filter(
    (character) => Number(character.height) < 150,
  ).length;

  const mediumCount = data.filter(
    (character) =>
      Number(character.height) >= 150 &&
      Number(character.height) < 180,
  ).length;

  const tallCount = data.filter(
    (character) => Number(character.height) >= 180,
  ).length;

  useEffect(() => {
    const chart = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: [
          'Short (below 150 cm)',
          'Medium (150–179 cm)',
          'Tall (180 cm and above)',
        ],
        datasets: [
          {
            label: 'Number of characters',
            data: [shortCount, mediumCount, tallCount],
            backgroundColor: ['#36A2EB', '#4BC0C0', '#FFCD56'],
            borderColor: '#ffffff',
            borderWidth: 2,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          title: {
            display: true,
            text: 'Character Height Distribution',
          },
          legend: {
            display: true,
            position: 'bottom',
          },
          tooltip: {
            callbacks: {
              label(context) {
                const count = context.raw;

                const percentage = data.length
                  ? ((count / data.length) * 100).toFixed(1)
                  : '0.0';

                return `${count} characters (${percentage}%)`;
              },
            },
          },
        },
      },
    });

    // Cleanup the Chart.js instance
    return () => {
      chart.destroy();
    };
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
        Height distribution: {shortCount} short, {mediumCount} medium,
        and {tallCount} tall characters.
      </p>
    </>
  );
}

function App() {
  return (
    <main className="container-fluid px-3 px-md-4 py-4">
      <header className="text-center mb-4">
        <h1>Star Wars Character Analytics</h1>

        <p className="text-muted">
          Explore character data through interactive visualizations.
        </p>
      </header>

      {/* Dataset Overview */}
      <section className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5">Dataset Overview</h2>

          <p className="text-muted">
            This dataset contains {characters.length} Star Wars
            characters, including their names, heights and birth
            years. The visualizations below compare character
            heights and explore their distribution across
            different height categories.
          </p>

          <hr />

          <div className="row text-center">
            <div className="col-4">
              <p className="text-muted mb-1">Characters</p>

              <p className="fs-3 fw-bold mb-0">
                {characters.length}
              </p>
            </div>

            <div className="col-4">
              <p className="text-muted mb-1">Attributes</p>

              <p className="fs-3 fw-bold mb-0">
                {Object.keys(characters[0] || {}).length}
              </p>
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
                Compare the heights of individual Star Wars
                characters in centimeters.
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
                Explore how characters are distributed across
                different height categories.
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