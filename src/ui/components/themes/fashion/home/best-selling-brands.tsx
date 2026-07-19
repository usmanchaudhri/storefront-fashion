import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionHomeBestSellingBrands } from "@/config/themes/fashion/home-brands";

export function BestSellingBrands({ channel }: { channel: string }) {
	return (
		<section
			className="fashion-brands-section border-y border-border py-section-md"
			aria-label="Best selling brands"
		>
			<div className="container-content">
				<div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
					<div>
						<p className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange-dark">
							Featured
						</p>
						<h2 className="mt-2 font-display text-2xl font-semibold italic tracking-tight text-foreground sm:text-3xl">
							Best selling brands
						</h2>
					</div>
					<LinkWithChannel
						href="/products"
						channel={channel}
						prefetch={false}
						className="hidden items-center gap-1.5 rounded-sm border border-border bg-card px-4 py-2 font-nav text-sm font-medium text-foreground transition-colors hover:border-brand-orange-dark hover:text-brand-orange-dark sm:inline-flex"
					>
						Shop all
						<ArrowUpRight className="h-4 w-4" aria-hidden />
					</LinkWithChannel>
				</div>

				<div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-5 lg:gap-2.5">
					{fashionHomeBestSellingBrands.map((brand) => (
						<BrandImageCard key={brand.name} channel={channel} {...brand} />
					))}
				</div>
			</div>
		</section>
	);
}

function BrandImageCard({
	channel,
	name,
	subtitle,
	href,
	image,
	imageAlt,
}: {
	channel: string;
	name: string;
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
			className="fashion-brand-card fashion-category-card group relative block aspect-[3/4] min-h-[220px] overflow-hidden bg-neutral-200 sm:min-h-[300px] lg:min-h-[360px]"
		>
			<Image
				src={image}
				alt={imageAlt}
				fill
				sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 18vw"
				className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
			/>
			<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5" />
			<div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
				<p className="font-nav text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/75 sm:text-xs">
					{subtitle}
				</p>
				<div className="mt-2 flex items-end justify-between gap-2">
					<h3 className="min-w-0">
						<span className="fashion-brand-name-highlight font-display text-lg font-bold italic leading-tight sm:text-xl lg:text-2xl">
							{name}
						</span>
					</h3>
					<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors group-hover:border-brand-orange group-hover:bg-brand-orange">
						<ArrowUpRight
							className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
							aria-hidden
						/>
					</span>
				</div>
			</div>
		</LinkWithChannel>
	);
}
