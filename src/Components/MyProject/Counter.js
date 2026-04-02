import React, { useState } from 'react';
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  // Logic to determine color class
  const getCountClass = () => {
    if (count > 0) return "count-positive";
    if (count < 0) return "count-negative";
    return "count-zero";
  };

  return (
    <div className="counter-wrapper">
      <div className={`counter-card ${getCountClass()}`}>
        <h3 className="counter-title">Counter App</h3>
        
        <div className="display-section">
          <p className="count-display">{count}</p>
        </div>

        <div className="button-group">
          <button className="btn inc" onClick={increment}>Increment</button>
          <button className="btn dec" onClick={decrement}>Decrement</button>
          <button className="btn res" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default Counter;