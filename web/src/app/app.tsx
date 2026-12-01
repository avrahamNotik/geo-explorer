import { useEffect, useState } from "react";
import { Route, Routes, Link } from "react-router-dom";
import { getApiStatus } from "./services/api";

export function App() {
  const [apiStatus, setApiStatus] = useState("Connecting...");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    getApiStatus()
      .then((data) => {
        setApiStatus(data.message);
      })
      .catch(() => {
        setApiError("Failed to connect to API");
      });
  }, []);

  return (
    <div>
      <h2>Backend Connection</h2>

      {apiError ? (
        <p style={{ color: "red" }}>{apiError}</p>
      ) : (
        <p>API Status: {apiStatus}</p>
      )}

      <br />
      <hr />
      <br />

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/page-2">Page 2</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div>
              This is the generated root route.
              <Link to="/page-2"> Click here for page 2.</Link>
            </div>
          }
        />
        <Route
          path="/page-2"
          element={
            <div>
              <Link to="/">Click here to go back to root page.</Link>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
