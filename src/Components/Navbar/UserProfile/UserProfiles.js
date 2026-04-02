
// import { useState } from "react"
// import HeaderEx from "../Header/HeaderEx"



// function UserProfiles() {
//   const [inpserach, setinpsearch] = useState("");

// const changeinput =(e)=>{
//   setinpsearch(e.target.value)
// } 

//   const user =[{
//     unitNo:1,
//     imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
//     name:"akshay",
//     role:"Senior Developer"
//   },
//   {
//     unitNo:2,
//     imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
//     name:"sachin",
//     role:"junior Developer"
//   },
//   {
//     unitNo:3,
//     imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
//     name:"tiger",
//     role:"Testing"
//   },
//   {
//     unitNo:4,
//     imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
//     name:"ritik",
//     role:"Manager"
//   }
// ]

//   const [inputvalue] =useState(user)

//   const searchresult =inputvalue.filter(prev=>prev.name.toLowerCase().includes(inpserach.toLowerCase()))

//   return (
//     <div>
//       <input type="text" value={inpserach} onChange={changeinput} />
//       {/* {user.map((ele)=>(
//         <HeaderEx users={ele}
//         key ={ele.unitNo}
//         id={ele.unitNo}
        
//       />
      
//       ))} */}

//       {searchresult.map((eachitem)=>(
//         <HeaderEx users ={eachitem}
//         key={eachitem.unitNo}/>
//       ))}
     
      
//     </div>
//   )
// }

// export default UserProfiles



import { useState } from "react"
import HeaderEx from "../Header/HeaderEx"
import "./UserProfiles.css" // Make sure to import the CSS

function UserProfiles() {
  const [inpserach, setinpsearch] = useState("");

  const changeinput = (e) => {
    setinpsearch(e.target.value)
  }

  const user = [
    {
      unitNo: 1,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
      name: "chandu",
      role: "Senior Developer"
    },
    {
      unitNo: 2,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
      name: "Avanthiks",
      role: "junior Developer"
    },
    {
      unitNo: 3,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
      name: "Mahesh",
      role: "Testing"
    },
    {
      unitNo: 4,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatSyGqo7LpKZ3Tp3WYgFORdhu3vqSD1lJ-MESw2oRVT-giSBEtzVqTs&s",
      name: "Roshan",
      role: "Manager"
    }
  ]

  const searchresult = user.filter(prev => 
    prev.name.toLowerCase().includes(inpserach.toLowerCase())
  )

  return (
    <div className="profiles-page">
      <div className="search-header">
        <h1 className="page-title">Team Directory</h1>
        <div className="search-container">
          <span className="search-icon">🔍
            
          </span>
          <input 
            type="text" 
            className="user-search-input"
            placeholder="Search team members..." 
            value={inpserach} 
            onChange={changeinput} 
          />
        </div>
      </div>

      <div className="profiles-grid">
        {searchresult.length > 0 ? (
          searchresult.map((eachitem) => (
            <HeaderEx users={eachitem} key={eachitem.unitNo} />
          ))
        ) : (
          <p className="no-results">No members found matching "{inpserach}"</p>
        )}
      </div>
    </div>
  )
}

export default UserProfiles
