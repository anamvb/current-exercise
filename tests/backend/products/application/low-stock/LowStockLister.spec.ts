import { describe, expect, it } from "vitest";

import { LowStockLister } from "@/contexts/backend/products/application/low-stock/LowStockLister";
import type { ProductRepository } from "@/contexts/backend/products/domain/ProductRepository";
import { Mock } from "../../../../shared/Mock";
import { ProductMother } from "../../domain/ProductMother";
import { ProductVariantMother } from "../../domain/ProductVariantMother";

describe("LowStockLister should", () => {
	const repository = Mock.create<ProductRepository>();
	const lister = new LowStockLister(repository);

	it("return every variant at or below the threshold ordered by stock then name", async () => {
		const alfa = ProductMother.create({
			name: "Alfa",
			variants: [
				ProductVariantMother.createPrimitives({ id: "a0", color: "Negro", size: "M", onlineStock: 0 }),
				ProductVariantMother.createPrimitives({ id: "a2", color: "Azul", size: "S", onlineStock: 2 }),
			],
		});
		const beta = ProductMother.create({
			name: "Beta",
			variants: [
				ProductVariantMother.createPrimitives({ id: "b1", color: "Rojo", size: "L", onlineStock: 1 }),
				ProductVariantMother.createPrimitives({ id: "bHigh", color: "Verde", size: "XL", onlineStock: 9 }),
			],
		});
		repository.searchAllShouldReturn([alfa, beta]);

		expect(await lister.list()).toEqual([
			{ productName: "Alfa", color: "Negro", size: "M", stock: 0 },
			{ productName: "Beta", color: "Rojo", size: "L", stock: 1 },
			{ productName: "Alfa", color: "Azul", size: "S", stock: 2 },
		]);
	});
});
