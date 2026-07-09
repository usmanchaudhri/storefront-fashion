import Image from "next/image";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { formatPrice } from "@/ui/components/plp/utils";
import { cn } from "@/lib/utils";
import { FashionQuickViewButton } from "../plp/fashion-quick-view";

export type FashionProductCardData = {
	id: string;
	name: string;
	href: string;
	price: number;
	currency: string;
	image: string;
	imageAlt: string;
	condition?: string;
	brand?: string | null;
	compareAtPrice?: number | null;
	colors?: { name: string; hex: string }[];
};

type Props = {
	product: FashionProductCardData;
	channel: string;
	priority?: boolean;
	imageSizes?: string;
	showQuickView?: boolean;
};

const imageFilterClass = "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]";

export function FashionProductCard({
	product,
	channel,
	priority = false,
	imageSizes,
	showQuickView = false,
}: Props) {
	const sizes = imageSizes ?? "(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw";

	return (
		<article className="group">
			<LinkWithChannel href={product.href} channel={channel} prefetch={false} className="block">
				<div className="border-border/80 relative mb-2.5 aspect-[3/4] overflow-hidden rounded-sm border bg-secondary shadow-sm">
					<Image
						src={product.image}
						alt={product.imageAlt}
						fill
						sizes={sizes}
						priority={priority}
						className={imageFilterClass}
					/>
					<div
						className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.08)_100%)]"
						aria-hidden
					/>
					{product.condition ? (
						<span className="bg-background/90 absolute left-2 top-2 rounded-sm px-2 py-0.5 font-nav text-[0.6rem] font-medium uppercase tracking-[0.1em] text-muted-foreground backdrop-blur-sm">
							{product.condition}
						</span>
					) : null}
					{showQuickView ? <FashionQuickViewButton product={product} channel={channel} /> : null}
				</div>

				<div className="space-y-1">
					{product.brand ? (
						<p className="font-nav text-[0.65rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
							{product.brand}
						</p>
					) : null}
					<h3 className="line-clamp-2 font-display text-xs font-medium leading-snug text-foreground transition-colors group-hover:text-brand-orange-dark sm:text-sm">
						{product.name}
					</h3>

					{product.colors && product.colors.length > 1 ? (
						<div className="flex items-center gap-1.5 pt-0.5">
							{product.colors.slice(0, 4).map((color) => (
								<span
									key={color.name}
									className="h-3.5 w-3.5 shrink-0 rounded-full border border-border"
									style={{ backgroundColor: color.hex }}
									title={color.name}
								/>
							))}
							{product.colors.length > 4 ? (
								<span className="text-[0.65rem] text-muted-foreground">+{product.colors.length - 4}</span>
							) : null}
						</div>
					) : null}

					{product.compareAtPrice ? (
						<div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5">
							<span className="text-sm font-semibold tabular-nums text-foreground">
								{formatPrice(product.price, product.currency)}
							</span>
							<span className="text-xs tabular-nums text-muted-foreground line-through">
								{formatPrice(product.compareAtPrice, product.currency)}
							</span>
						</div>
					) : (
						<p className="pt-0.5 text-xs font-semibold tabular-nums text-foreground sm:text-sm">
							{formatPrice(product.price, product.currency)}
						</p>
					)}
				</div>
			</LinkWithChannel>
		</article>
	);
}

export function FashionProductCardSkeleton() {
	return (
		<div className="space-y-2.5">
			<div className={cn("aspect-[3/4] animate-pulse rounded-sm bg-secondary")} />
			<div className="h-4 w-3/4 animate-pulse rounded bg-secondary" />
			<div className="h-4 w-1/3 animate-pulse rounded bg-secondary" />
		</div>
	);
}
