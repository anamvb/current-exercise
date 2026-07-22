import { retailContainer } from "@/contexts/backend/shared/infrastructure/RetailContainer";
import { PageHeader } from "@/contexts/frontend/retail/sections/PageHeader";
import { formatMoney, formatStatus, variantLabel } from "@/contexts/frontend/retail/ui/format";
import { Badge } from "@/contexts/frontend/design-system/atoms/Badge";
import { Button } from "@/contexts/frontend/design-system/atoms/Button";

import { confirmOrder } from "../actions/checkout/confirmOrder";
import { removeCartLine } from "../actions/checkout/removeCartLine";
import styles from "./page.module.scss";

export const dynamic = "force-dynamic";

type CheckoutPageProps = {
	searchParams: Promise<{ order?: string }>;
};

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
	const { order } = await searchParams;
	const checkout = await retailContainer.checkoutViewGetter.get();
	const isEmpty = checkout.lines.length === 0;

	return (
		<main>
			<PageHeader
				eyebrow="Pago"
				title="Revisa y confirma tu pedido."
				description="Revisa el carrito, confirma el envío a domicilio y realiza tu pedido."
			/>

			<section className={`container ${styles.layout}`}>
				<div className={styles.main}>
					{order ? (
						<div className={styles.confirmation} role="status">
							<p className={styles.confirmationTitle}>Pedido confirmado</p>
							<p className={styles.confirmationDetail}>
								El pedido <strong>{order}</strong> se ha realizado. Tu carrito está vacío.
							</p>
						</div>
					) : null}

					<article className={styles.card}>
						<div className={styles.cardHead}>
							<div>
								<p className="eyebrow">Pedido</p>
								<h2 className={styles.cardTitle}>Resumen del carrito</h2>
							</div>
							<Badge color="alt-1">{formatStatus(checkout.status)}</Badge>
						</div>
						<div className={styles.lines}>
							{isEmpty ? (
								<div className={styles.empty}>
									<p className={styles.emptyTitle}>Tu carrito está vacío</p>
									<p className={styles.emptyDetail}>Añade un producto del catálogo antes de finalizar la compra.</p>
								</div>
							) : (
								checkout.lines.map((line) => (
									<div key={line.variantId} className={styles.line}>
										<div>
											<p className={styles.lineName}>{line.productName}</p>
											<p className={styles.lineMeta}>
												{variantLabel(line.color, line.size)} · Cant. {line.quantity}
											</p>
										</div>
										<div className={styles.lineRight}>
											<p className={styles.lineTotal}>
												{formatMoney({ amount: line.priceAmount * line.quantity, currency: "EUR" })}
											</p>
											<form action={removeCartLine}>
												<input type="hidden" name="variantId" value={line.variantId} />
												<button
													type="submit"
													aria-label={`Quitar ${line.productName} ${variantLabel(line.color, line.size)}`}
													className={styles.remove}
												>
													<svg
														aria-hidden="true"
														width="16"
														height="16"
														fill="none"
														stroke="currentColor"
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2"
														viewBox="0 0 24 24"
													>
														<path d="M4 7h16" />
														<path d="M10 11v6" />
														<path d="M14 11v6" />
														<path d="M5 7l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -13" />
														<path d="M9 7V4a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
													</svg>
												</button>
											</form>
										</div>
									</div>
								))
							)}
						</div>
					</article>

					<article className={styles.card}>
						<p className="eyebrow">Método de envío</p>
						<h2 className={styles.cardTitle}>Cómo llega</h2>
						<div className={styles.delivery}>
							<span className={styles.deliveryDot} aria-hidden="true" />
							<div>
								<p className={styles.lineName}>Envío a domicilio</p>
								<p className={styles.lineMeta}>Envío estándar a casa, con tu stock ya reservado.</p>
							</div>
						</div>
					</article>
				</div>

				<aside className={styles.summary}>
					<p className={styles.summaryEyebrow}>Pago</p>
					<p className={styles.summaryTotal}>{formatMoney({ amount: checkout.subtotalAmount, currency: "EUR" })}</p>
					<p className={styles.summaryDetail}>Total del pedido antes del envío. El pago está simulado.</p>
					<div className={styles.summaryActions}>
						<form action={confirmOrder}>
							<Button disabled={isEmpty} type="submit">
								Confirmar pedido
							</Button>
						</form>
						<Button href="/" mode="inverted">
							Volver al catálogo
						</Button>
					</div>
				</aside>
			</section>
		</main>
	);
}
