import Link from "next/link";

import Brand from "@/contexts/frontend/design-system/icons/brand.svg";

import styles from "./Footer.module.scss";

export function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className={styles.footer}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.brandBlock}>
					<Brand aria-hidden="true" className={styles.logo} />
					<p className={styles.tagline}>Ropa sólida para gente que deja el código (y el armario) limpio.</p>
				</div>
				<nav className={styles.links} aria-label="Pie de página">
					<Link href="/">Catálogo</Link>
					<Link href="/checkout">Pago</Link>
					<Link href="/admin">Admin</Link>
				</nav>
			</div>
			<div className={`container ${styles.legal}`}>
				<span>© {year} Codely Atelier</span>
				<span>Hecho con el sistema de diseño de Codely</span>
			</div>
		</footer>
	);
}
