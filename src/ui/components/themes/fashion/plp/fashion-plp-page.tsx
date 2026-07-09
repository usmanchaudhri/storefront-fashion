"use client";

import { useState, Suspense } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/ui/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/ui/components/ui/dropdown-menu";
import { Badge } from "@/ui/components/ui/badge";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
	SheetCloseButton,
} from "@/ui/components/ui/sheet";
import { Pagination } from "@/ui/components/pagination";
import { useProductFilters, type CategoryOption } from "@/ui/components/plp";
import type { ProductCardData } from "@/ui/components/plp/product-card";
import type { SortOption } from "@/ui/components/plp/filter-bar";
import { FashionFilterSidebar, FashionActiveFilterChips } from "./fashion-filter-sidebar";
import { FashionProductGrid } from "./fashion-product-grid";

interface FashionPlpPageProps {
	channel: string;
	products: ProductCardData[];
	pageInfo: {
		hasNextPage: boolean;
		hasPreviousPage: boolean;
		startCursor?: string | null;
		endCursor?: string | null;
	};
	totalCount?: number;
	resolvedCategories?: Array<{ slug: string; id: string; name: string }>;
	catalogCategoryOptions?: CategoryOption[];
	enableCategoryFilter?: boolean;
	/** True when Saleor returned no products and no demo placeholders apply */
	isEmptyCatalog?: boolean;
}

function PaginationSkeleton() {
	return (
		<nav className="flex items-center justify-center gap-x-4 px-4 pt-10">
			<span className="h-9 w-24 animate-pulse rounded-sm bg-secondary" />
			<span className="h-9 w-24 animate-pulse rounded-sm bg-secondary" />
		</nav>
	);
}

const SORT_LABELS: Record<SortOption, string> = {
	featured: "Featured",
	newest: "Newest",
	price_asc: "Price: Low to High",
	price_desc: "Price: High to Low",
	bestselling: "Best Selling",
};

export function FashionPlpPage({
	channel,
	products,
	pageInfo,
	resolvedCategories = [],
	catalogCategoryOptions,
	enableCategoryFilter = false,
	isEmptyCatalog = false,
}: FashionPlpPageProps) {
	const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

	const {
		filteredProducts,
		categoryOptions,
		colorOptions,
		sizeOptions,
		priceRanges,
		selectedCategories,
		selectedColors,
		selectedSizes,
		selectedPriceRange,
		sortValue,
		activeFilters,
		handleCategoryToggle,
		handleColorToggle,
		handleSizeToggle,
		handlePriceRangeChange,
		handleSortChange,
		handleRemoveFilter,
		handleClearFilters,
	} = useProductFilters({
		products,
		resolvedCategories,
		enableCategoryFilter,
		catalogCategoryOptions,
	});

	const hasFilters =
		categoryOptions.length > 0 || colorOptions.length > 0 || sizeOptions.length > 0 || priceRanges.length > 0;

	const activeFilterCount =
		selectedCategories.length + selectedColors.length + selectedSizes.length + (selectedPriceRange ? 1 : 0);

	const sidebarProps = {
		categoryOptions: enableCategoryFilter ? categoryOptions : [],
		colorOptions,
		sizeOptions,
		priceRanges,
		selectedCategories,
		selectedColors,
		selectedSizes,
		selectedPriceRange,
		onCategoryToggle: enableCategoryFilter ? handleCategoryToggle : undefined,
		onColorToggle: handleColorToggle,
		onSizeToggle: handleSizeToggle,
		onPriceRangeChange: handlePriceRangeChange,
		onClearFilters: handleClearFilters,
	};

	return (
		<div className="container-content py-6 lg:py-8">
			<div className="flex gap-8 lg:gap-10">
				{hasFilters ? (
					<div className="hidden w-52 shrink-0 lg:block xl:w-56">
						<div className="sticky top-[calc(var(--header-height)+1rem)] max-h-[calc(100dvh-var(--header-height)-2rem)] overflow-y-auto pr-2">
							<FashionFilterSidebar {...sidebarProps} />
						</div>
					</div>
				) : null}

				<div className="min-w-0 flex-1">
					<div className="bg-background/95 sticky top-[var(--header-height)] z-20 -mx-4 mb-4 border-b border-border px-4 py-3 backdrop-blur-sm sm:-mx-0 sm:px-0">
						<div className="flex items-center justify-between gap-3">
							<div className="flex items-center gap-2">
								{hasFilters ? (
									<Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
										<SheetTrigger asChild>
											<Button
												variant="outline-solid"
												size="sm"
												className="bg-transparent font-nav text-xs uppercase tracking-wide lg:hidden"
											>
												<SlidersHorizontal className="mr-1.5 h-4 w-4" />
												Filters
												{activeFilterCount > 0 ? (
													<Badge variant="secondary" className="ml-2 h-5 px-1.5 py-0 text-xs">
														{activeFilterCount}
													</Badge>
												) : null}
											</Button>
										</SheetTrigger>
										<SheetContent side="left" className="flex w-[min(100%,320px)] flex-col p-0">
											<SheetHeader className="flex-row items-center justify-between border-b border-border px-4 py-4">
												<SheetTitle className="font-nav text-xs uppercase tracking-wide">Filters</SheetTitle>
												<SheetCloseButton />
											</SheetHeader>
											<div className="flex-1 overflow-y-auto px-4 pb-6">
												<FashionFilterSidebar
													{...sidebarProps}
													onClearFilters={() => {
														handleClearFilters();
														setMobileFiltersOpen(false);
													}}
												/>
											</div>
										</SheetContent>
									</Sheet>
								) : null}

								<span className="font-nav text-xs uppercase tracking-[0.12em] text-muted-foreground">
									{filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
								</span>
							</div>

							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant="outline-solid"
										size="sm"
										className="bg-transparent font-nav text-xs uppercase tracking-wide"
									>
										{SORT_LABELS[sortValue]}
										<ChevronDown className="ml-1.5 h-4 w-4 opacity-50" />
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end" className="w-48">
									<DropdownMenuRadioGroup
										value={sortValue}
										onValueChange={(v) => handleSortChange(v as SortOption)}
									>
										{(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
											<DropdownMenuRadioItem key={key} value={key} className="text-sm">
												{SORT_LABELS[key]}
											</DropdownMenuRadioItem>
										))}
									</DropdownMenuRadioGroup>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</div>

					<FashionActiveFilterChips
						activeFilters={activeFilters}
						onRemoveFilter={handleRemoveFilter}
						onClearFilters={handleClearFilters}
					/>

					{filteredProducts.length > 0 ? (
						<FashionProductGrid products={filteredProducts} channel={channel} />
					) : (
						<div className="py-16 text-center">
							<p className="font-display text-lg italic text-muted-foreground">
								{isEmptyCatalog ? "No pieces in this category yet." : "No pieces match your filters."}
							</p>
							{isEmptyCatalog ? (
								<p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
									In Saleor Dashboard, assign the product to this category, add at least one variant with
									price and stock, and publish it on the{" "}
									<span className="font-medium text-foreground">default-channel</span> storefront channel.
								</p>
							) : null}
							{!isEmptyCatalog ? (
								<button
									type="button"
									onClick={handleClearFilters}
									className="mt-4 font-nav text-xs uppercase tracking-wide text-foreground underline underline-offset-4"
								>
									Clear all filters
								</button>
							) : null}
						</div>
					)}

					<Suspense fallback={<PaginationSkeleton />}>
						<FashionPagination pageInfo={pageInfo} />
					</Suspense>
				</div>
			</div>
		</div>
	);
}

function FashionPagination({ pageInfo }: { pageInfo: FashionPlpPageProps["pageInfo"] }) {
	return (
		<div className="fashion-pagination [&_a.rounded]:bg-primary [&_a.rounded]:text-primary-foreground [&_a]:rounded-sm [&_nav]:border-0 [&_nav]:pt-10">
			<Pagination pageInfo={pageInfo} />
		</div>
	);
}
