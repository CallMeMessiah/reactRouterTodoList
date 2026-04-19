import { Link, useNavigate } from "react-router";
import styles from "./App.module.css";

export const TodoDetails = ({
  inputValue,
  requestDebouncedGetItem,
  requestNewToDoItem,
  requestToSort,
}) => {
  const navigate = useNavigate();
  return (
    <div className={styles.header}>
      <Link to="/">
        <div className={styles.headerTitle}>TODO LIST</div>
      </Link>
      <div className={styles.search}>
        <input
          className={styles.searchTodo}
          ref={inputValue}
          type="text"
          onChange={() => {
            requestDebouncedGetItem();
            navigate("/");
          }}
        />
        <button className={styles.find} onClick={requestNewToDoItem}>
          Add
        </button>
        <button
          className={styles.sort}
          onClick={() => {
            requestToSort();
            navigate("/");
          }}
        >
          Sort
        </button>
      </div>
    </div>
  );
};
