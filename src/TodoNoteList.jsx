import styles from "./App.module.css";
import { NavLink } from "react-router";
import { TodoNote } from "./TodoNote";

export const TodoNoteList = ({ todos, truncateText, isLoading }) => {
  return (
    <>
      {isLoading ? (
        <div className={styles.loader}></div>
      ) : todos.length === 0 ? (
        <div className={styles.nothing}>Nothing to do...</div>
      ) : (
        <ul className={styles.todoItems}>
          {todos.map((todo) => (
            <li key={todo.id}>
              <NavLink to={`/todos/${todo.id}`} className={styles.todoItem}>
                <div
                  className={`${styles.description.length} ${todo.done ? styles.line : ""}`}
                >
                  {truncateText(todo.description, 25)}
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
