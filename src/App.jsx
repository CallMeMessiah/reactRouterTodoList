import { useEffect, useState, useRef } from "react";
import { Routes, Route, Outlet, Link, Navigate } from "react-router-dom";
import styles from "./App.module.css";
import {
  useRequestNewToDoItem,
  useRequestToSort,
  useRequestUpdateToDoItem,
  useRequestDeleteToDoItem,
  useRequestDebouncedGetItem,
} from "./assets/hooks/index";
import { TodoDetails } from "./TodoDetails";
import { TodoNoteList } from "./TodoNoteList";
import { TodoNote } from "./TodoNote";
import { NotFound } from "./NotFound";

export const App = () => {
  const [todos, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const inputValue = useRef(null);
  const [TodosFlag, setTodosFlag] = useState(false);
  const timerId = useRef(null);
  const refreshTodosFlag = () => {
    setTodosFlag(!TodosFlag);
  };

  useEffect(() => {
    fetch("http://localhost:3004/todos/")
      .then((loadedData) => loadedData.json())
      .then((productsData) => setProducts(productsData))
      .finally(() => setIsLoading(false));
  }, [TodosFlag]);

  const truncateText = (text, num) => {
    if (text.length > num) {
      const slicedText = text.slice(0, num);
      let lastSpaceIndex = slicedText.lastIndexOf(" ");
      lastSpaceIndex = lastSpaceIndex === -1 ? num : lastSpaceIndex;
      return slicedText.slice(0, lastSpaceIndex) + "...";
    }
    return text;
  };

  const requestNewToDoItem = useRequestNewToDoItem(
    setIsLoading,
    inputValue,
    refreshTodosFlag,
  );
  const requestToSort = useRequestToSort(setIsLoading, setProducts);

  const requestUpdateToDoItem = useRequestUpdateToDoItem(
    refreshTodosFlag,
    setIsLoading,
  );

  const requestDeleteToDoItem = useRequestDeleteToDoItem(
    setIsLoading,
    refreshTodosFlag,
  );
  const requestDebouncedGetItem = useRequestDebouncedGetItem(
    setIsLoading,
    setProducts,
    timerId,
    inputValue,
  );

  return (
    <>
      <div className={styles.container}>
        <TodoDetails
          inputValue={inputValue}
          requestDebouncedGetItem={requestDebouncedGetItem}
          requestNewToDoItem={requestNewToDoItem}
          requestToSort={requestToSort}
        ></TodoDetails>
      </div>
      <Routes>
        <Route
          path="/"
          element={
            <TodoNoteList
              todos={todos}
              truncateText={truncateText}
              isLoading={isLoading}
            />
          }
        ></Route>
        <Route
          path="/todos/:id"
          element={
            <TodoNote
              todos={todos}
              requestUpdateToDoItem={requestUpdateToDoItem}
              requestDeleteToDoItem={requestDeleteToDoItem}
              isLoading={isLoading}
            />
          }
        ></Route>
        <Route path="*" element={<Navigate to="/404" />} />
        <Route path="/404" element={<NotFound />} />
      </Routes>
    </>
  );
};
