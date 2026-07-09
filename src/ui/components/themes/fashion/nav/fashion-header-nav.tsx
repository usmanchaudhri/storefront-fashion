import { getFashionNavItems } from "./get-fashion-nav-items";
import { FashionNavDropdown } from "./fashion-nav-dropdown";
import { fashionNavBrands } from "@/config/themes/fashion/brands";
import { getFashionNavSuppliers } from "@/config/themes/fashion/nav-suppliers";

function NavMenuSkeleton() {
	return (
		<div className="flex items-center gap-1">
			{Array.from({ length: 3 }).map((_, i) => (
				<span key={i} className="inline-block h-7 w-20 animate-pulse rounded bg-muted" />
			))}
		</div>
	);
}

export async function FashionHeaderNav({ channel }: { channel: string }) {
	const categoryItems = await getFashionNavItems(channel);
	const supplierItems = getFashionNavSuppliers();

	return (
		<nav className="flex shrink-0 items-center gap-0.5" aria-label="Main">
			<FashionNavDropdown channel={channel} label="Categories" items={categoryItems} />
			<FashionNavDropdown channel={channel} label="Brands" items={fashionNavBrands} />
			<FashionNavDropdown channel={channel} label="Suppliers" items={supplierItems} />
		</nav>
	);
}

export { NavMenuSkeleton as CategoriesMenuSkeleton };
