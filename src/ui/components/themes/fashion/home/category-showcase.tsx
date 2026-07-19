import Image from "next/image";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionHomeCategories } from "@/config/themes/fashion/home-categories";
import { FashionCategoryProducts, FashionCategoryProductsSkeleton } from "./fashion-category-products";

export function CategoryShowcase({ channel }: { channel: string }) {
	return (
		<section className="bg-background py-section-sm" aria-label="Shop by collection">
			<div className="container-content">
				<div className="mb-6 flex items-end justify-between gap-4">
					<div>
						<p className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
							Collections
						</p>
						<h2 className="mt-1 font-display text-xl font-semibold italic tracking-tight text-foreground sm:text-2xl lg:text-3xl">
							Shop the edit
						</h2>
					</div>
					<LinkWithChannel
						href="/products"
						channel={channel}
						prefetch={false}
						className="hidden items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-brand-orange-dark sm:inline-flex"
					>
						View all
						<ArrowUpRight className="h-4 w-4" aria-hidden />
					</LinkWithChannel>
				</div>

				<div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
					{fashionHomeCategories.slice(0, 4).map((category) => (
						<CategoryImageCard key={category.href} channel={channel} {...category} />
					))}
				</div>

				<Suspense fallback={<FashionCategoryProductsSkeleton />}>
					<FashionCategoryProducts channel={channel} />
				</Suspense>
			</div>
		</section>
	);
}

function CategoryImageCard({
	channel,
	title,
	subtitle,
	href,
	image,
	imageAlt,
}: {
	channel: string;
	title: string;
	subtitle: string;
	href: string;
	image: string;
	imageAlt: string;
}) {
	return (
		<LinkWithChannel
			channel={channel}
			href={href}
			prefetch={false}
			className="fashion-category-card group relative block aspect-[4/5] max-h-56 overflow-hidden bg-neutral-200 sm:max-h-64"
		>
			<Image
				src={image}
				alt={imageAlt}
				fill
				sizes="(max-width: 640px) 50vw, 25vw"
				className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
			/>
			<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
			<div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
				<p className="font-nav text-[0.6rem] font-medium uppercase tracking-[0.12em] text-white/70 sm:text-[0.65rem]">
					{subtitle}
				</p>
				<div className="mt-0.5 flex items-center justify-between gap-1.5">
					<h3 className="font-display text-xs font-semibold text-white sm:text-sm">{title}</h3>
					<ArrowUpRight
						className="h-3.5 w-3.5 shrink-0 text-white/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
						aria-hidden
					/>
				</div>
			</div>
		</LinkWithChannel>
	);
}
