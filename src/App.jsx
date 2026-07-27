import { useState } from "react";
import "./App.css";

import Calculator from "./components/Calculator";
import Watchlist from "./components/Watchlist";

function App() {

  const [page, setPage] = useState("home");

  return (

    <div className="app">

      {page === "home" && (

        <div className="home">

          <h1>MusicTracker</h1>

          <div className="cards">

            <button
              className="card"
              onClick={() => setPage("calculator")}
            >
              <h2>Calculadora</h2>
            </button>

            <button
              className="card"
              onClick={() => setPage("watchlist")}
            >
              <h2>Watchlist</h2>
            </button>

          </div>

        </div>

      )}

      {page === "calculator" && (

        <Calculator
          back={() => setPage("home")}
        />

      )}

      {page === "watchlist" && (

        <Watchlist
          back={() => setPage("home")}
        />

      )}

    </div>

  );

}

export default App;