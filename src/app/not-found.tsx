import { Button } from "@/contexts/frontend/design-system/atoms/Button";

import styles from "./status.module.scss";

export default function NotFound() {
	return (
		<main className={`container ${styles.status}`}>
			<p className="eyebrow">404</p>
			<h1 className={styles.title}>No encontramos esa página</h1>
			<p className={styles.detail}>El producto o la página que buscas no existe.</p>
			<div className={styles.actions}>
				<Button href="/">Volver al catálogo</Button>
			</div>
		</main>
	);
}
