import React, { useState } from "react";
import "./SimpleTodoList.css";

function Todo() {
  const initialTodos = [
    { unique: 1, message: "Rent the movie for tomorrow night" },
    { unique: 2, message: "Confirm yoga session tomorrow morning" },
    { unique: 3, message: "Order fruit on bigbasket" },
    { unique: 4, message: "Pay electricity bill before due date" },
    { unique: 5, message: "Call mom and catch up this evening" },
    { unique: 6, message: "Refill water bottles for the week" },
    { unique: 7, message: "Back up laptop files to hard drive" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [list, setList] = useState(initialTodos);

  const onChangeSearchInput = (event) => {
    setSearchTerm(event.target.value);
  };

  const onDelete = (id) => {
    const updatedList = list.filter((item) => item.unique !== id);
    setList(updatedList);
  };

  const filteredList = list.filter((item) =>
    item.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="todo-card">
        <h2 className="main-title">Simple Todo</h2>
        
        <input
          type="text"
          className="search-bar"
          placeholder="Search your tasks..."
          value={searchTerm}
          onChange={onChangeSearchInput}
        />

        <ul className="todo-list">
          {filteredList.map((item) => (
            <li key={item.unique} className="todo-item-block">
              <span className="todo-text">{item.message}</span>
              <button className="delete-btn" onClick={() => onDelete(item.unique)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
        
        {filteredList.length === 0 && (
          <p className="no-results">No tasks found matching your search.</p>
        )}
      </div>
    </div>
  );
}

export default Todo;