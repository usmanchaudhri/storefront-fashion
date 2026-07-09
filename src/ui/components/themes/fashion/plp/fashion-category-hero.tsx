import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
	label: string;
	href: string;
}

interface FashionCategoryHeroProps {
	title?: string;
	description?: string | null;
	breadcrumbs: BreadcrumbItem[];
	itemCount?: number;
}

/** Compact vintage PLP/PDP header — breadcrumb, optional title, optional count. */
export function FashionCategoryHero({
	title,
	description,
	breadcrumbs,
	itemCount,
}: FashionCategoryHeroProps) {
	return (
		<section className="border-b border-border bg-background py-4 sm:py-5">
			<div className="container-content">
				<nav className="mb-3 flex flex-wrap items-center gap-1.5 font-nav text-xs uppercase tracking-[0.12em] text-muted-foreground">
					{breadcrumbs.map((crumb, index) => (
						<span key={crumb.href} className="flex items-center gap-1.5">
							{index > 0 && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden />}
							{index === breadcrumbs.length - 1 ? (
								<span className="text-foreground">{crumb.label}</span>
							) : (
								<Link href={crumb.href} className="transition-colors hover:text-brand-orange-dark">
									{crumb.label}
								</Link>
							)}
						</span>
					))}
				</nav>

				{title ? (
					<div className="flex flex-wrap items-end justify-between gap-3">
						<div>
							<h1 className="font-display text-xl font-semibold italic tracking-tight text-foreground sm:text-2xl">
								{title}
							</h1>
							{description ? (
								<p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
							) : null}
						</div>
						{itemCount !== undefined ? (
							<p className="font-nav text-xs uppercase tracking-[0.14em] text-muted-foreground">
								{itemCount} {itemCount === 1 ? "item" : "items"}
							</p>
						) : null}
					</div>
				) : null}
			</div>
		</section>
	);
}
