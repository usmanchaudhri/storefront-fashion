import { fashionSuppliers } from "@/config/themes/fashion/suppliers";
import type { FashionNavDropdownItem } from "@/ui/components/themes/fashion/nav/fashion-nav-dropdown";

function supplierAnchorId(name: string): string {
	return `supplier-${name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "")}`;
}

export function getFashionNavSuppliers(): FashionNavDropdownItem[] {
	return [
		{ name: "All suppliers", href: "/#suppliers" },
		...fashionSuppliers.map((supplier) => ({
			name: supplier.name,
			href: `/#${supplierAnchorId(supplier.name)}`,
		})),
	];
}

export { supplierAnchorId };
