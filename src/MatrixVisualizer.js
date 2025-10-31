import React, { useState } from "react";
import "./App.css";

function App() {
  const numRows = 10;
  const numCols = 10;

  const [grid, setGrid] = useState(
    Array.from({ length: numRows }, () =>
      Array.from({ length: numCols }, () => false)
    )
  );

  const toggleCell = (r, c) => {
    const newGrid = grid.map((row, i) =>
      row.map((cell, j) => (i === r && j === c ? !cell : cell))
    );
    setGrid(newGrid);
  };

  return (
    <div className="App">
      <h1>React Matrix Visualizer</h1>
      <p>
        Click on any cell to toggle its color. This React project demonstrates
        dynamic grid rendering, state management, and interaction logic.
      </p>

      <div className="grid">
        {grid.map((row, i) => (
          <div key={i} className="row">
            {row.map((cell, j) => (
              <div
                key={j}
                className={`cell ${cell ? "active" : ""}`}
                onClick={() => toggleCell(i, j)}
              ></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
