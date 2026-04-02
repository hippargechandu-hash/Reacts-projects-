import React, { useState } from "react";

import "./Fruits.css"

function Mango() {
  const [mango, setMango] = useState(0);
  const [banana, setBanana] = useState(0);

  const mangoCount = () => setMango(mango + 1);
  const bananaCount = () => setBanana(banana + 1);

  return (
    <div className="nn">
      <h1 style={{ color: "block" }}>
        Bob ate <span>{mango}</span> mangoes and <span>{banana}</span> bananas
      </h1>

      <div className="print">
        <img src="./images/mongo.png" alt="Mango" />
        <img src="./images/banana.png" alt="Banana" />

        <div className="Banana">
          <button onClick={mangoCount}>Mango</button>
          <button onClick={bananaCount}>Banana</button>
        </div>
      </div>
    </div>
  );
}

export default Mango;