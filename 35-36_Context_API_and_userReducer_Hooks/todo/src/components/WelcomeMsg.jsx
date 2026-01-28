import styles from "./WelcomeMsg.module.css";
import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";
const WelcomeMsg = () => {
  const contextobj = useContext(TodoItemsContext);
  const todoItems = contextobj.todoItems;
  return (
    todoItems.length === 0 && (
      <p classNameNameName={styles.welcome}>Enjoy your day</p>
    )
  );
};

export default WelcomeMsg;
