import { notFound } from "next/navigation";

import { retailContainer } from "@/contexts/backend/shared/infrastructure/RetailContainer";
import { sizeOrder } from "@/contexts/backend/products/domain/ProductVariant";
import { ProductCard } from "@/contexts/frontend/retail/sections/ProductCard";
import { ProductVisual } from "@/contexts/frontend/retail/sections/ProductVisual";
import { formatMoney } from "@/contexts/frontend/retail/ui/format";
import { Badge } from "@/contexts/frontend/design-system/atoms/Badge";

import styles from "./page.module.scss";
import { ProductPurchasePanel } from "./ProductPurchasePanel";

type ProductPageProps = {
	params: Promise<{ id: string }>;
};

type SizeGuideRow = { size: string; chest: number; length: number };

function buildSizeGuide(variants: { size: string; measurements: { chest: number; length: number } }[]): SizeGuideRow[] {
	const rows: SizeGuideRow[] = [];

	for (const size of sizeOrder) {
		const variant = variants.find((candidate) => candidate.size === size);

		if (variant) {
			rows.push({ size, chest: variant.measurements.chest, length: variant.measurements.length });
		}
	}

	return rows;
}

async function relatedProducts(productId: string, collection: string) {
	const all = await retailContainer.productsSearcher.search();
	const sameCollection = all.filter((product) => product.id !== productId && product.collection === collection);
	const others = all.filter((product) => product.id !== productId && product.collection !== collection);

	return [...sameCollection, ...others].slice(0, 4);
}

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: ProductPageProps) {
	const { id } = await params;
	const product = await retailContainer.productFinder.find(id);

	if (!product) {
		notFound();
	}

	const selectedVariantId = product.firstAvailableVariantId;
	const sizeGuide = buildSizeGuide(product.variants);
	const related = await relatedProducts(product.id, product.collection);

	return (
		<main className={`container ${styles.main}`}>
			<div className="page-grid">
				<div className={styles.media}>
					<ProductVisual product={product} size="hero" priority />

					<div className={styles.info}>
						<details className={styles.infoItem}>
							<summary className={styles.infoSummary}>Más detalles</summary>
							<div className={styles.infoBody}>
								<p>Tejido principal de algodón de gramaje medio. Diseñado en A Coruña.</p>
								<p>Lavar a máquina en frío, no usar secadora. Planchar del revés.</p>
							</div>
						</details>
						<details className={styles.infoItem}>
							<summary className={styles.infoSummary}>Guía de tallas</summary>
							<div className={styles.infoBody}>
								<table className={styles.sizeTable}>
									<thead>
										<tr>
											<th>Talla</th>
											<th>Pecho (cm)</th>
											<th>Largo (cm)</th>
										</tr>
									</thead>
									<tbody>
										{sizeGuide.map((row) => (
											<tr key={row.size}>
												<td>{row.size}</td>
												<td>{row.chest}</td>
												<td>{row.length}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</details>
						<details className={styles.infoItem}>
							<summary className={styles.infoSummary}>Envíos y devoluciones</summary>
							<div className={styles.infoBody}>
								<p>Envío a domicilio en 2-4 días laborables.</p>
								<p>Devoluciones gratuitas durante 30 días si no te convence.</p>
							</div>
						</details>
					</div>
				</div>

				<section className={styles.details}>
					<p className="eyebrow">{product.collection}</p>
					<h1 className={styles.name}>{product.name}</h1>
					<p className={styles.description}>{product.description}</p>

					<div className={styles.badges}>
						{product.badges.map((badge) => (
							<Badge key={badge} color={badge === "Edición limitada" ? "alt-4" : "alt-1"}>
								{badge}
							</Badge>
						))}
					</div>

					<p className={styles.price}>{formatMoney(product.price)}</p>

					<ProductPurchasePanel initialVariantId={selectedVariantId} product={product} />
				</section>
			</div>

			{related.length > 0 ? (
				<section className={styles.related}>
					<p className="eyebrow">Colección</p>
					<h2 className={styles.sectionHeading}>También te puede gustar</h2>
					<div className={styles.relatedGrid}>
						{related.map((item) => (
							<ProductCard key={item.id} product={item} />
						))}
					</div>
				</section>
			) : null}
		</main>
	);
}
