import { Routes, Route } from "react-router-dom";
import TodoList from "./components/TodoList";
import TaskPage from "./pages/TaskPage";
import NotFound from "./pages/NotFound";
import styles from "./app.module.css";

function App() {
  return (
    <div className={styles.app}>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/task/:id" element={<TaskPage />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
