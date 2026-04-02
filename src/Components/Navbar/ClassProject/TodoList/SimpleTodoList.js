  


import React, { useState } from "react";
import "./SimpleTodoList.css"

function Todo() {

 const Nametodo = [
  { unique: 1, message: "Rent the movie for tomorrow night" },
  { unique: 2, message: "Confirm yoga session tomorrow morning" },
  { unique: 3, message: "Order fruit on bigbasket" },
  { unique: 4, message: "Pay electricity bill before due date" },
  { unique: 5, message: "Call mom and catch up this evening" },
  { unique: 6, message: "Refill water bottles for the week" },
  { unique: 7, message: "Back up laptop files to hard drive" },
  
];

  const [todo, setTodo] = useState("");
  const [list, setList] = useState(Nametodo);

  const onChangeSeachInput = (event) => {
    setTodo(event.target.value);
  };

  const onDelete = (id) => {
    const updatedList = list.filter(
      (eachItem) => eachItem.unique !== id
    );
    setList(updatedList);
  };

  const searchResult = list.filter((eachUser) =>
    eachUser.message
      .toLowerCase()
      .includes(todo.toLowerCase())
  );

  return (
    <div className="todo">
      <h2 className="h2">Simple Todo</h2>
      <p
        value={todo}
        onChange={onChangeSeachInput}
      />

      <p>
        {searchResult.map((item) => (
          <li key={item.unique}>
            {item.message}
            <button onClick={() => onDelete(item.unique)}>
              DELETE
            </button>
          </li>
        ))}
      </p>
    </div>
  );
}

export default Todo;