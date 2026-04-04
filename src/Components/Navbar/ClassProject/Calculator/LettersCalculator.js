// // import React, {  useState } from 'react'
// // // import '../letter.css'

// // function LettersCalculator() {

// //     const [value ,setvalue] = useState("")
   
   
    
// //     const changeinput =(e)=>{
// //         const val = e.target.value;
// //         setvalue(val)
    
// //     }

// //   return (
// //     <div className='pp'>
// //         <h2>Calculate the Letters you enter</h2>
// //         <input type="text" placeholder='enter the please' value={value} onChange={changeinput}/>
// //         <button>No of Letters :{value.length}</button>
      
// //     </div>
// //   )
// // }

// // export default LettersCalculator





// import React, { useState } from 'react';

// function LettersCalculator() {
//   const [value, setValue] = useState("");

//   const changeInput = (e) => {
//     setValue(e.target.value);
//   };

//   // 1. Define Style Objects
//   const styles = {
//     wrapper: {
//       minHeight: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//       alignItems: 'center',
//       backgroundColor: '#0f172a', // Slate 900
//       fontFamily: "'Inter', sans-serif",
//       padding: '20px',
//       margin: 0,
//     },
//     heading: {
//       color: '#ffffff',
//       fontSize: '2rem',
//       marginBottom: '30px',
//       textAlign: 'center',
//       fontWeight: '800',
//     },
//     inputField: {
//       width: '100%',
//       maxWidth: '400px',
//       height: '55px',
//       padding: '0 20px',
//       borderRadius: '12px',
//       border: '2px solid #334155',
//       backgroundColor: '#1e293b',
//       color: '#ffffff',
//       fontSize: '1.1rem',
//       outline: 'none',
//       marginBottom: '20px',
//       transition: 'border-color 0.3s ease',
//     },
//     countButton: {
//       backgroundColor: '#38bdf8', // Sky Blue
//       color: '#0f172a',
//       border: 'none',
//       padding: '15px 30px',
//       borderRadius: '10px',
//       fontSize: '1.1rem',
//       fontWeight: '700',
//       cursor: 'default',
//       boxShadow: '0 10px 15px -3px rgba(56, 189, 248, 0.3)',
//     }
//   };

//   return (
//     <div style={styles.wrapper}>
//       <h2 style={styles.heading}>Calculate the Letters you enter</h2>
      
//       <input 
//         type="text" 
//         placeholder="Type something..." 
//         value={value} 
//         onChange={changeInput}
//         style={styles.inputField}
//         // Basic focus effect using an onFocus/onBlur if needed, 
//         // but for pure inline, we stay with the base object.
//       />
      
//       <button style={styles.countButton}>
//         No of Letters: {value.length}
//       </button>
//     </div>
//   );
// }

// export default LettersCalculator;

import React, { useState } from 'react';

function LettersCalculator() {
  const [value, setValue] = useState("");

  const changeInput = (e) => {
    setValue(e.target.value);
  };

  // Logic to ignore spaces (optional)
  // const letterCount = value.replace(/\s+/g, '').length;
  const letterCount = value.length;

  const styles = {
    wrapper: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#0f172a',
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: '20px',
    },
    card: {
      backgroundColor: '#1e293b',
      padding: '40px',
      borderRadius: '24px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
      textAlign: 'center',
      width: '100%',
      maxWidth: '450px',
    },
    heading: {
      color: '#f8fafc',
      fontSize: '1.75rem',
      marginBottom: '24px',
      fontWeight: '700',
    },
    inputField: {
      width: '100%',
      padding: '16px 20px',
      borderRadius: '12px',
      border: '2px solid #334155',
      backgroundColor: '#0f172a',
      color: '#38bdf8',
      fontSize: '1.1rem',
      outline: 'none',
      marginBottom: '25px',
      boxSizing: 'border-box', // Crucial for layout
    },
    resultBlock: {
      display: 'inline-block',
      backgroundColor: '#38bdf8',
      color: '#0f172a',
      padding: '12px 24px',
      borderRadius: '8px',
      fontSize: '1.2rem',
      fontWeight: '800',
      boxShadow: '0 4px 14px 0 rgba(56, 189, 248, 0.39)',
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Calculate the Letters you enter</h2>
        
        <input 
          type="text" 
          placeholder="Enter your text here..." 
          value={value} 
          onChange={changeInput}
          style={styles.inputField}
        />
        
        <div style={styles.resultBlock}>
          No. of Letters: {letterCount}
        </div>
      </div>
    </div>
  );
}

export default LettersCalculator;

