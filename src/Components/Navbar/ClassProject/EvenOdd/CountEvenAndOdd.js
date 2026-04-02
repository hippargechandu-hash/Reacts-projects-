import React, { useState } from 'react';
import "./Style.css";

function CountEvenAndOdd() {
  const [evenNum, setEvenNum] = useState(0);
  const [oddNum, setOddNum] = useState(1);
  const [evenMsg, setEvenMsg] = useState("");
  const [oddMsg, setOddMsg] = useState("");

  const flash = (setter, text) => {
    setter(text);
    setTimeout(() => setter(""), 1800);
  };

  const incrEven = () => {
    if (evenNum >= 100) { flash(setEvenMsg, "Max 100 reached"); return; }
    setEvenNum(n => n + 2);
  };
  const decrEven = () => {
    if (evenNum <= 0) { flash(setEvenMsg, "Min 0 reached"); return; }
    setEvenNum(n => n - 2);
  };
  const randomEven = () => {
    const r = Math.floor(Math.random() * 51) * 2;
    setEvenNum(r);
    flash(setEvenMsg, `Random → ${r}`);
  };

  const incrOdd = () => {
    if (oddNum >= 99) { flash(setOddMsg, "Max 99 reached"); return; }
    setOddNum(n => n + 2);
  };
  const decrOdd = () => {
    if (oddNum <= 1) { flash(setOddMsg, "Min 1 reached"); return; }
    setOddNum(n => n - 2);
  };
  const randomOdd = () => {
    const r = Math.floor(Math.random() * 50) * 2 + 1;
    setOddNum(r);
    flash(setOddMsg, `Random → ${r}`);
  };

  return (
    <div className="page">
      <h1 className="page-title">Even & Odd Counter</h1>
      <div className="grid">

        <div className="card even-card">
          <span className="card-label">EVEN</span>
          <div className="count-display">{evenNum}</div>
          <p className="card-hint">Count is Even</p>
          {evenMsg && <p className="flash-msg">{evenMsg}</p>}
          <div className="btn-row">
            <button className="btn" onClick={decrEven}>−</button>
            <button className="btn" onClick={incrEven}>+</button>
          </div>
          <button className="btn btn-random" onClick={randomEven}>
            Random 0–100
          </button>
        </div>

        <div className="card odd-card">
          <span className="card-label">ODD</span>
          <div className="count-display">{oddNum}</div>
          <p className="card-hint">Count is Odd</p>
          {oddMsg && <p className="flash-msg">{oddMsg}</p>}
          <div className="btn-row">
            <button className="btn" onClick={decrOdd}>−</button>
            <button className="btn" onClick={incrOdd}>+</button>
          </div>
          <button className="btn btn-random" onClick={randomOdd}>
            Random 1–99
          </button>
        </div>

      </div>
    </div>
  );
}

export default CountEvenAndOdd;