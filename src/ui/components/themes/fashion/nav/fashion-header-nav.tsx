import { getFashionNavCategoryColumns } from "./get-fashion-nav-items";
import { FashionCategoriesDropdown } from "./fashion-categories-dropdown";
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
	const categoryColumns = await getFashionNavCategoryColumns(channel);
	const supplierItems = getFashionNavSuppliers();

	return (
		<nav className="flex shrink-0 items-center gap-1 sm:gap-1.5" aria-label="Main">
			<FashionCategoriesDropdown channel={channel} columns={categoryColumns} />
			<FashionNavDropdown channel={channel} label="Brands" items={fashionNavBrands} />
			<FashionNavDropdown channel={channel} label="Suppliers" items={supplierItems} />
		</nav>
	);
}

export { NavMenuSkeleton as CategoriesMenuSkeleton };
