"use client";

import { Button } from "@/contexts/frontend/design-system/atoms/Button";

import styles from "./status.module.scss";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
	return (
		<main className={`container ${styles.status}`}>
			<p className="eyebrow">Algo ha ido mal</p>
			<h1 className={styles.title}>No se pudo cargar esta vista</h1>
			<p className={styles.detail}>Ha ocurrido un error inesperado. Inténtalo de nuevo.</p>
			<div className={styles.actions}>
				<Button onClick={reset}>Reintentar</Button>
				<Button href="/" mode="quaternary">
					Volver al catálogo
				</Button>
			</div>
		</main>
	);
}
