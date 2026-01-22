import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchArcs } from "../services/metronAPI";

function Home() {
  const [query, setQuery] = useState("");
  const [arcs, setArcs] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    try {
      setLoading(true);
      const arcs = await searchArcs(query);
      setArcs(arcs);
    } catch (error) {
      console.error("Error al buscar:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Comic Reading Order</h1>

        <div className="search-container">
          <input
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for any comic arc..."
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button className="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>

        {loading && <p className="loading">Loading...</p>}
      </div>

      {!loading && arcs.length > 0 && (
        <ul className="arcs-list">
          {arcs.map((arc) => (
            <li
              key={arc.id}
              className="arc-item"
              onClick={() => navigate(`/arc/${arc.id}`)}
            >
              {arc.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
