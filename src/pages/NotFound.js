import { Link } from "react-router-dom";
import styles from "../app.module.css";

export default function NotFound() {
	return (
		<div className={styles.container}>
			<h2>❌ Ошибка 404</h2>
			<p>Страница не найдена</p>
			<Link to="/" className={styles.button}>
				⬅ Вернуться на главную
			</Link>
		</div>
	);
}
