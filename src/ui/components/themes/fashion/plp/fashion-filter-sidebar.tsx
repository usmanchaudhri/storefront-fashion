"use client";

import { type ReactNode } from "react";
import { Check, X } from "lucide-react";
import type {
	ActiveFilter,
	CategoryFilterOption,
	FilterOption,
	SortOption,
} from "@/ui/components/plp/filter-bar";
import { cn } from "@/lib/utils";

type PriceRange = { label: string; value: string; count: number };

type FashionFilterSidebarProps = {
	categoryOptions?: readonly CategoryFilterOption[];
	colorOptions?: readonly FilterOption[];
	sizeOptions?: readonly FilterOption[];
	priceRanges?: readonly PriceRange[];
	selectedCategories?: readonly string[];
	selectedColors?: readonly string[];
	selectedSizes?: readonly string[];
	selectedPriceRange?: string | null;
	onCategoryToggle?: (slug: string) => void;
	onColorToggle?: (color: string) => void;
	onSizeToggle?: (size: string) => void;
	onPriceRangeChange?: (range: string | null) => void;
	onClearFilters?: () => void;
	className?: string;
};

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className="border-b border-border py-5 last:border-0">
			<h3 className="mb-3 font-nav text-[0.65rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
				{title}
			</h3>
			{children}
		</div>
	);
}

export function FashionFilterSidebar({
	categoryOptions = [],
	colorOptions = [],
	sizeOptions = [],
	priceRanges = [],
	selectedCategories = [],
	selectedColors = [],
	selectedSizes = [],
	selectedPriceRange = null,
	onCategoryToggle,
	onColorToggle,
	onSizeToggle,
	onPriceRangeChange,
	onClearFilters,
	className,
}: FashionFilterSidebarProps) {
	const activeCount =
		selectedCategories.length + selectedColors.length + selectedSizes.length + (selectedPriceRange ? 1 : 0);

	return (
		<aside className={cn("text-sm", className)}>
			<div className="mb-4 flex items-center justify-between">
				<p className="font-nav text-xs font-medium uppercase tracking-[0.14em] text-foreground">Filters</p>
				{activeCount > 0 && onClearFilters ? (
					<button
						type="button"
						onClick={onClearFilters}
						className="font-nav text-[0.65rem] uppercase tracking-wide text-muted-foreground transition-colors hover:text-brand-orange-dark"
					>
						Clear all
					</button>
				) : null}
			</div>

			{categoryOptions.length > 0 && onCategoryToggle ? (
				<FilterSection title="Category">
					<ul className="space-y-2.5">
						{categoryOptions.map((category) => {
							const isSelected = selectedCategories.includes(category.slug);
							return (
								<li key={category.slug}>
									<button
										type="button"
										onClick={() => onCategoryToggle(category.slug)}
										className="flex w-full items-center gap-2.5 text-left"
									>
										<span
											className={cn(
												"flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
												isSelected
													? "border-brand-orange-dark bg-brand-orange-dark text-primary-foreground"
													: "border-border",
											)}
										>
											{isSelected ? <Check className="h-2.5 w-2.5" /> : null}
										</span>
										<span className="text-sm text-foreground">{category.name}</span>
									</button>
								</li>
							);
						})}
					</ul>
				</FilterSection>
			) : null}

			{colorOptions.length > 0 && onColorToggle ? (
				<FilterSection title="Color">
					<ul className="space-y-2.5">
						{colorOptions.map((color) => {
							const isSelected = selectedColors.includes(color.name);
							return (
								<li key={color.name}>
									<button
										type="button"
										onClick={() => onColorToggle(color.name)}
										className="flex w-full items-center gap-2.5 text-left"
									>
										<span
											className={cn(
												"flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
												isSelected
													? "border-brand-orange-dark bg-brand-orange-dark text-primary-foreground"
													: "border-border",
											)}
										>
											{isSelected ? <Check className="h-2.5 w-2.5" /> : null}
										</span>
										{color.hex ? (
											<span
												className="h-4 w-4 shrink-0 rounded-full border border-border"
												style={{ backgroundColor: color.hex }}
											/>
										) : null}
										<span className="flex-1 text-sm">{color.name}</span>
									</button>
								</li>
							);
						})}
					</ul>
				</FilterSection>
			) : null}

			{sizeOptions.length > 0 && onSizeToggle ? (
				<FilterSection title="Size">
					<div className="flex flex-wrap gap-1.5">
						{sizeOptions.map((size) => {
							const isSelected = selectedSizes.includes(size.name);
							return (
								<button
									key={size.name}
									type="button"
									onClick={() => onSizeToggle(size.name)}
									className={cn(
										"rounded-sm border px-2.5 py-1 font-nav text-[0.65rem] uppercase tracking-wide transition-colors",
										isSelected
											? "border-brand-orange-dark bg-brand-orange-dark text-primary-foreground"
											: "hover:border-brand-orange-dark/50 border-border text-foreground",
									)}
								>
									{size.name}
								</button>
							);
						})}
					</div>
				</FilterSection>
			) : null}

			{priceRanges.length > 0 && onPriceRangeChange ? (
				<FilterSection title="Price">
					<ul className="space-y-2.5">
						{priceRanges.map((range) => {
							const isSelected = selectedPriceRange === range.value;
							return (
								<li key={range.value}>
									<button
										type="button"
										onClick={() => onPriceRangeChange(isSelected ? null : range.value)}
										className="flex w-full items-center gap-2.5 text-left"
									>
										<span
											className={cn(
												"flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
												isSelected ? "border-brand-orange-dark bg-brand-orange-dark" : "border-border",
											)}
										>
											{isSelected ? (
												<span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
											) : null}
										</span>
										<span className="text-sm">{range.label}</span>
									</button>
								</li>
							);
						})}
					</ul>
				</FilterSection>
			) : null}
		</aside>
	);
}

export function FashionActiveFilterChips({
	activeFilters,
	onRemoveFilter,
	onClearFilters,
}: {
	activeFilters: readonly ActiveFilter[];
	onRemoveFilter: (key: string, value: string) => void;
	onClearFilters: () => void;
}) {
	if (activeFilters.length === 0) {
		return null;
	}

	return (
		<div className="scrollbar-hide -mx-1 mb-4 flex flex-wrap items-center gap-2 px-1 py-1">
			{activeFilters.map((filter) => (
				<span
					key={`${filter.key}-${filter.value}`}
					className="inline-flex items-center gap-1 rounded-sm border border-border bg-secondary px-2 py-1 text-xs"
				>
					<span className="text-muted-foreground">{filter.label}:</span>
					{filter.value}
					<button
						type="button"
						onClick={() => onRemoveFilter(filter.key, filter.value)}
						className="ml-0.5 rounded-sm p-0.5 transition-colors hover:bg-background"
					>
						<X className="h-3 w-3" />
						<span className="sr-only">Remove {filter.value} filter</span>
					</button>
				</span>
			))}
			<button
				type="button"
				onClick={onClearFilters}
				className="font-nav text-[0.65rem] uppercase tracking-wide text-muted-foreground transition-colors hover:text-brand-orange-dark"
			>
				Clear all
			</button>
		</div>
	);
}

export type { SortOption };
