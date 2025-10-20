import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import styles from "../app.module.css";

const API_URL = "http://localhost:3005/todos";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(false);

  // 🔹 Загрузка данных
  useEffect(() => {
    axios.get(API_URL).then((res) => setTodos(res.data));
  }, []);

  // 🔹 Debounce поиска
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  // ➕ Добавление новой задачи
  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await axios.post(API_URL, { title: newTodo, completed: false });
    setNewTodo("");
    const res = await axios.get(API_URL);
    setTodos(res.data);
  };

  // 🔍 Фильтрация и сортировка
  const filteredTodos = useMemo(() => {
    let list = todos.filter((todo) =>
      todo.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    if (sortAsc) {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [todos, debouncedSearch, sortAsc]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📋 Список дел</h1>

      {/* Добавление */}
      <div className={styles.addForm}>
        <input
          type="text"
          placeholder="Новое дело..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className={styles.input}
        />
        <button onClick={addTodo} className={styles.button}>
          Добавить
        </button>
      </div>

      {/* Поиск и сортировка */}
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Поиск..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.input}
        />
        <button
          onClick={() => setSortAsc((p) => !p)}
          className={styles.button}
        >
          {sortAsc ? "Отключить сортировку" : "Сортировать A–Я"}
        </button>
      </div>

      {/* Список задач */}
      <ul className={styles.list}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={styles.item}>
            <Link to={`/task/${todo.id}`} className={styles.itemText}>
              {todo.title.length > 40
                ? todo.title.slice(0, 40) + "..."
                : todo.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
