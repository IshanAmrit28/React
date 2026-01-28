import { useState, useRef } from "react";
import { MdAddBox } from "react-icons/md";
function Addtodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const noOfUpdates = useRef(0);

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
    noOfUpdates.current += 1;
  };
  const handleDateChange = (event) => {
    setDueDate(event.target.value);
    console.log(`number of updates are :${noOfUpdates.current}`);
  };

  const handleAddBtnClicked = (event) => {
    event.preventDefault();
    onNewItem(todoName, dueDate);
    setDueDate("");
    setTodoName("");
  };
  return (
    <div classNameNameName="container">
      <form
        action=""
        classNameNameName="row kg-row"
        onSubmit={handleAddBtnClicked}
      >
        <div classNameNameName="col-6">
          <input
            type="text"
            value={todoName}
            placeholder="Enter Todo here"
            onChange={handleNameChange}
          />
        </div>
        <div classNameNameName="col-4">
          <input type="date" value={dueDate} onChange={handleDateChange} />
        </div>
        <div classNameNameName="col-2">
          <button
            onSubmit={handleAddBtnClicked}
            type="submit"
            classNameNameName="btn btn-success kg-button"
          >
            <MdAddBox />
          </button>
        </div>
      </form>
    </div>
  );
}

export default Addtodo;
