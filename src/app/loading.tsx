import styles from "./status.module.scss";

export default function Loading() {
	return (
		<main className={`container ${styles.status}`} aria-busy="true">
			<p className="eyebrow">Cargando</p>
			<h1 className={styles.title}>Preparando la tienda…</h1>
		</main>
	);
}
