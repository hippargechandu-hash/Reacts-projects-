// import React,{useState} from 'react'

// function Feedback() {
//  const [Feed,setFeed]=useState("")
// const emojis = ["😊" ,"😢", "😭"]
// const Result= emojis.map(value,index=()=>{
// <button onClick={setFeed(value)}></button>
// })
//   return (
//     <div>
//       {Feed?<>
//       (<button onClick={Feed}>
//         <p>Thank you</p>
//       </button>)
//       </>:
//       <>
//       <h3>How to satisfied are you with our Costomer performance? </h3>
//       <div>{Result?Result:null}</div>
//       </>
      
//       }
      
//     </div>
//   )
// }

// export default Feedback






import React, { useState } from "react";
import "./Feedback.css"

function Feedback() {
  const [feed, setFeed] = useState("");

  const emojis = ["😊", "😢", "😭"];

  // create buttons using map
  const result = emojis.map((value, index) => (
    <button key={index}className="emoji-btn" onClick={() => setFeed(value)}>
      {value}
    </button>
  ));

  return (
    <div  className="container">
      {feed ? (
        <>
          <h2 className="h2">Thank you {feed}</h2>
        </>
      ) : (
        <>
          <h3 className="question" >How satisfied are you with our Customer performance?</h3>
          <div  className="emoji-box" >{result}</div>
        </>
      )}
    </div>
  );
}

export default Feedback;