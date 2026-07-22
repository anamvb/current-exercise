import Link from "next/link";

import { retailContainer } from "@/contexts/backend/shared/infrastructure/RetailContainer";
import { PageHeader } from "@/contexts/frontend/retail/sections/PageHeader";
import { ProductCard } from "@/contexts/frontend/retail/sections/ProductCard";
import { Badge } from "@/contexts/frontend/design-system/atoms/Badge";

import styles from "./page.module.scss";

export const dynamic = "force-dynamic";

type CatalogPageProps = {
	searchParams: Promise<{ coleccion?: string; categoria?: string }>;
};

function catalogHref(coleccion?: string, categoria?: string): string {
	const params = new URLSearchParams();

	if (coleccion) {
		params.set("coleccion", coleccion);
	}

	if (categoria) {
		params.set("categoria", categoria);
	}

	const query = params.toString();

	return query ? `/?${query}` : "/";
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
	const { coleccion, categoria } = await searchParams;
	const [products, categories] = await Promise.all([
		retailContainer.productsSearcher.search({ collection: coleccion, category: categoria }),
		retailContainer.categoriesLister.list(),
	]);
	const totalStock = products.reduce((total, product) => total + product.totalOnlineStock, 0);

	const filters = [{ label: "Todas", value: undefined }, ...categories.map((name) => ({ label: name, value: name }))];

	return (
		<main>
			<PageHeader
				showUnderscore
				eyebrow={coleccion ? "Colección" : "Codely Atelier"}
				title={coleccion ?? "Código limpio, estilo pro"}
				description={
					coleccion
						? `Todo lo bueno de la colección ${coleccion}, sin deuda técnica.`
						: "Prendas listas para producción, sin costuras legacy. Elige color y talla, y hacemos deploy directo a tu armario."
				}
				aside={
					<div className={styles.summary}>
						<Badge color="alt-1">Colección activa</Badge>
						<p className={styles.summaryCount}>{products.length} productos</p>
						<p className={styles.summaryDetail}>{totalStock} unidades listas para enviar.</p>
					</div>
				}
			/>

			<section className={`container ${styles.section}`}>
				<div className={styles.toolbar}>
					<div>
						<p className="eyebrow">Catálogo</p>
						<h2 className={styles.heading}>Explora la colección</h2>
					</div>
					<nav className={styles.filters} aria-label="Filtrar por tipo de prenda">
						{filters.map((filter) => {
							const isActive = (filter.value ?? undefined) === (categoria ?? undefined);

							return (
								<Link
									key={filter.label}
									href={catalogHref(coleccion, filter.value)}
									aria-current={isActive ? "page" : undefined}
									className={`${styles.filter} ${isActive ? styles.filterActive : ""}`}
								>
									{filter.label}
								</Link>
							);
						})}
					</nav>
				</div>

				{products.length === 0 ? (
					<p className={styles.empty}>Todavía no hay productos en esta colección.</p>
				) : (
					<div className={styles.grid}>
						{products.map((product, index) => (
							<ProductCard key={product.id} product={product} priority={index === 0} />
						))}
					</div>
				)}
			</section>
		</main>
	);
}
