import React, { useState } from "react";
import "./Fruits.css";

function Mango() {
  const [mango, setMango] = useState(0);
  const [banana, setBanana] = useState(0);

  const mangoCount = () => setMango(mango + 1);
  const bananaCount = () => setBanana(banana + 1);

  return (
    <div className="app-wrapper">
      <div className="fruit-card">
        <h1 className="title">
          Bob ate <span className="count-block">{mango}</span> mangoes and <span className="count-block">{banana}</span> bananas
        </h1>

        <div className="fruit-container">
          {/* Mango Block */}
          <div className="fruit-item">
            <img 
              src="https://img.icons8.com/color/144/mango.png" 
              alt="Mango" 
              className="fruit-img"
            />
            <button className="btn mango-btn" onClick={mangoCount}>
              Eat Mango
            </button>
          </div>

          {/* Banana Block */}
          <div className="fruit-item">
            <img 
              src="https://img.icons8.com/color/144/banana.png" 
              alt="Banana" 
              className="fruit-img"
            />
            <button className="btn banana-btn" onClick={bananaCount}>
              Eat Banana
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mango;