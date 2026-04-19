import { useParams, Link, useNavigate } from "react-router";
import styles from "./App.module.css";
import { NotFound } from "./NotFound";
export const TodoNote = ({
  todos,
  requestUpdateToDoItem,
  requestDeleteToDoItem,
  isLoading,
}) => {
  const navigate = useNavigate();
  const params = useParams();
  console.log(params.id);
  console.log(todos);
  const todoItem = todos.find((todo) => todo.id === Number(params.id));
  if (isLoading) return <div className={styles.loader}></div>;
  if (!todoItem) return <NotFound />;
  return (
    <>
      <div
        className={`${styles.description} ${styles.active} ${todoItem.done ? styles.line : ""}`}
      >
        {todoItem.description}
      </div>
      <div className={styles.deleteDone}>
        <button
          className={styles.deleteDoneButton}
          onClick={() =>
            requestUpdateToDoItem(
              todoItem.description,
              todoItem.id,
              todoItem.done,
            )
          }
        >
          done
        </button>
        <button
          className={styles.deleteDoneButton}
          onClick={() => {
            requestDeleteToDoItem(todoItem.id);
            navigate("/");
          }}
        >
          delete
        </button>
        <button
          className={styles.deleteDoneButton}
          onClick={() => {
            navigate("/");
          }}
        >
          back
        </button>
      </div>
    </>
  );
};
