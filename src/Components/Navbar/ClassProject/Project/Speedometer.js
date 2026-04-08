import React, { useState } from 'react';
import "./Speed.css";

function Speedmeter() {
  const [speed, setSpeed] = useState(0);
  const MAX = 200;
  const STEP = 20;

  const accelerate = () => {
    if (speed < MAX) setSpeed(prev => prev + STEP);
  };

  const brake = () => {
    if (speed > 0) setSpeed(prev => prev - STEP);
  };

  const ratio = speed / MAX;
  const needleAngle = -130 + ratio * 260;

  const getColor = () => {
    if (speed <= 60)  return '#3a6';
    if (speed <= 120) return '#e8a020';
    return '#d04545';
  };

  const getStatus = () => {
    if (speed === 0)   return { text: 'idle',     color: '#555',    bg: 'transparent' };
    if (speed <= 60)   return { text: 'cruising', color: '#3a6',    bg: '#1a2e1e' };
    if (speed <= 120)  return { text: 'fast',     color: '#e8a020', bg: '#2a1e0a' };
    return               { text: 'danger',   color: '#d04545', bg: '#2e1010' };
  };

  const status = getStatus();

  return (
    <div className="sp-wrap">
      <p className="sp-label">Speedometer</p>

      <div className="sp-gauge">
        <svg width="280" height="160" viewBox="0 0 280 160">
          <path className="sp-arc-bg" d="M 30 150 A 110 110 0 0 1 250 150" />
          <path
            className="sp-arc-fill"
            d="M 30 150 A 110 110 0 0 1 250 150"
            style={{ stroke: getColor(), strokeDasharray: 346, strokeDashoffset: 346 - 346 * ratio }}
          />
          <g style={{ transformOrigin: '140px 150px', transform: `rotate(${needleAngle}deg)`, transition: 'transform 0.4s cubic-bezier(.4,0,.2,1)' }}>
            <line x1="140" y1="150" x2="140" y2="55" stroke="#e8e8e8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="140" y1="150" x2="140" y2="162" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="140" cy="150" r="10" className="sp-center" />
          <circle cx="140" cy="150" r="4" fill="#e8e8e8" />
          <text x="22"  y="148" fill="#444" fontSize="10" fontFamily="Rajdhani,sans-serif" textAnchor="middle">0</text>
          <text x="258" y="148" fill="#444" fontSize="10" fontFamily="Rajdhani,sans-serif" textAnchor="middle">200</text>
          <text x="140" y="30"  fill="#444" fontSize="10" fontFamily="Rajdhani,sans-serif" textAnchor="middle">100</text>
        </svg>
      </div>

      <div className="sp-reading">
        <div className="sp-num">{speed}</div>
        <div className="sp-unit">km/h</div>
        <div className="sp-status" style={{ color: status.color, background: status.bg }}>
          {status.text}
        </div>
      </div>

      <div className="sp-btns">
        <button className="sp-btn accel" onClick={accelerate}>Accelerate</button>
        <button className="sp-btn brake"  onClick={brake}>Brake</button>
      </div>
    </div>
  );
}

export default Speedmeter;











// import React,{useState} from 'react'
// import "./Speedmeter.css"

// function Speedmeter() {
//     const[speed,setspeed]=useState(0)
    
//     const accerate=()=>{
//       if(speed<200){
//         setspeed(prev=>prev+20)
//       }
//     }
//       const Decrement=()=>{
//         if(speed>0){
//           setspeed(prev=>prev-20)
//         }
      
// };
//   return (
//     <div className='brake'>  
//     <div style={{display:"flex",textAlign:"center",height:"200px",width:"300px"}}>
//       <div>
//         <h1>Speed is<span>{speed}</span>rmph</h1>
//         <img src='Screenshot 2026-02-24 133222.png'></img>
//       <button onClick={accerate}>Accerate</button>
//       <button onClick={Decrement}>Brake</button>
//     </div>
//     </div>
//     </div>
//   )
// }
// export default Speedmeter



// import React, { useState } from 'react';
// import "./Speedmeter.css"; // Ensure this path is correct!

// function Speedmeter() {
//   const [speed, setSpeed] = useState(0);

//   const accelerate = () => {
//     if (speed < 200) setSpeed(prev => prev + 20);
//   };

//   const applyBrake = () => {
//     if (speed > 0) setSpeed(prev => prev - 20);
//   };

//   // 0mph = -90deg (Left)
//   // 100mph = 0deg (Top)
//   // 200mph = 90deg (Right)
//   const needleRotation = (speed / 200) * 180 - 90;

//   return (
//     <div className="main-container">
//       <div className="speedometer-card">
//         <h1>Speed: <span className="speed-text" style={{color: speed > 160 ? '#ff4d4d' : '#00ffcc'}}>{speed}</span> mph</h1>
        
//         <div className="gauge-wrapper">
//           <img 
//             src="https://cdn-icons-png.flaticon.com/512/4848/4848834.png" 
//             alt="Gauge Face" 
//             className="gauge-base"
//           />
//           <div 
//             className="needle" 
//             style={{ transform: `rotate(${needleRotation}deg)` }}
//           ></div>
//         </div>

//         <div className="controls">
//           <button className="btn accelerate" onClick={accelerate}>Accelerate</button>
//           <button className="btn brake" onClick={applyBrake}>Brake</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Speedmeter;