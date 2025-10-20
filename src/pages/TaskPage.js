import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "../app.module.css";

const API_URL = "http://localhost:3005/todos";

export default function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/${id}`)
      .then((res) => {
        setTodo(res.data);
        setEditText(res.data.title);
      })
      .catch(() => navigate("/404"));
  }, [id, navigate]);

  const updateTodo = async () => {
    await axios.patch(`${API_URL}/${id}`, { title: editText });
    navigate("/");
  };

  const deleteTodo = async () => {
    await axios.delete(`${API_URL}/${id}`);
    navigate("/");
  };

  if (!todo) return <p>Загрузка...</p>;

  return (
    <div className={styles.container}>
      <button onClick={() => navigate(-1)} className={styles.button}>
        ⬅ Назад
      </button>
      <h2 className={styles.title}>📝 {todo.title}</h2>

      <textarea
        className={styles.input}
        rows="5"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={updateTodo} className={styles.button}>
          💾 Сохранить
        </button>
        <button onClick={deleteTodo} className={styles.button}>
          🗑 Удалить
        </button>
      </div>
    </div>
  );
}
