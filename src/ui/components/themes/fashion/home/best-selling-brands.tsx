import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionHomeBestSellingBrands } from "@/config/themes/fashion/home-brands";

export function BestSellingBrands({ channel }: { channel: string }) {
	return (
		<section className="bg-background py-section-sm" aria-label="Best selling brands">
			<div className="container-content">
				<div className="mb-6 flex items-end justify-between gap-4">
					<div>
						<p className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
							Brands
						</p>
						<h2 className="mt-1 font-display text-base font-semibold italic tracking-tight text-foreground sm:text-lg">
							Best selling brands
						</h2>
					</div>
					<LinkWithChannel
						href="/products"
						channel={channel}
						prefetch={false}
						className="hidden items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-brand-orange-dark sm:inline-flex"
					>
						Shop all
						<ArrowUpRight className="h-4 w-4" aria-hidden />
					</LinkWithChannel>
				</div>

				<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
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
			className="fashion-category-card group relative block aspect-[4/5] max-h-56 overflow-hidden bg-neutral-200 sm:max-h-64"
		>
			<Image
				src={image}
				alt={imageAlt}
				fill
				sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
				className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
			/>
			<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
			<div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
				<p className="font-nav text-[0.6rem] font-medium uppercase tracking-[0.12em] text-white/70 sm:text-[0.65rem]">
					{subtitle}
				</p>
				<div className="mt-0.5 flex items-center justify-between gap-1.5">
					<h3 className="font-display text-xs font-semibold text-white sm:text-sm">{name}</h3>
					<ArrowUpRight
						className="h-3.5 w-3.5 shrink-0 text-white/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
						aria-hidden
					/>
				</div>
			</div>
		</LinkWithChannel>
	);
}
