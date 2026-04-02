import React, { useState } from "react";
import "./Google.css";

function GoogleSearch() {
  const [search, setSearch] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Your Data Array
  const Data = [
    { name: "Gopal" },
    { name: "Sasi" },
    { name: "Avinash" },
    { name: "Chandrashekar" },
    { name: "Basha" },
    { name: "Anil" },
    { name: "Naveen" }
  ];

  // Filtering Logic
  const filteredResults = Data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="google-wrapper">
      <div className="search-container">
        
        {/* Official Google Logo */}
        <img 
          src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" 
          alt="Google Logo" 
          className="google-logo" 
        />

        {/* Search Box Wrapper */}
        <div className={`search-box-wrapper ${showResults && search ? "has-results" : ""}`}>
          <div className="input-group">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search Google or type a URL"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setShowResults(true)}
              /* Delay blur to allow clicks on list items */
              onBlur={() => setTimeout(() => setShowResults(false), 200)}
            />
          </div>

          {/* Search Suggestions Dropdown */}
          {showResults && search && (
            <ul className="results-list">
              {filteredResults.map((value, index) => (
                <li 
                  key={index} 
                  className={`result-item ${value.name === "Avinash" ? "special-block" : ""}`}
                >
                  <span className="clock-icon">🕒</span>
                  <span className="name-text">{value.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Google Buttons */}
        <div className="button-row">
          <button className="google-btn">Google Search</button>
          <button className="google-btn">I'm Feeling Lucky</button>
        </div>
      </div>
    </div>
  );
}

export default GoogleSearch;