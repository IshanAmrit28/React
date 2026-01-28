import AppName from "./components/AppName";
import Addtodo from "./components/Addtodo";
import TodoItem1 from "./components/TodoItem1";
import TodoItem2 from "./components/TodoItem2";

function App() {
  return (
    <center classNameNameName="todo-container">
      <AppName />
      <Addtodo />
      <div classNameNameName="items-container">
        <TodoItem1 />
        <TodoItem2 />
      </div>
    </center>
  );
}

export default App;
