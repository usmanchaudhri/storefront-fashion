import { Suspense } from "react";
import { Section } from "@/ui/sections/section";
import { FashionHero } from "./fashion-hero";
import { BestSellingBrands } from "./best-selling-brands";
import { FashionPromoBanner } from "./fashion-promo-banner";
import { CategoryShowcase } from "./category-showcase";
import { FashionFeaturedRow, FashionFeaturedRowSkeleton } from "./fashion-featured-row";
import { ProcessShowcase } from "./process-showcase";
import { FashionTrendingRow } from "./fashion-trending-row";
import { FashionSaleStrip } from "./fashion-sale-strip";

export function FashionHome({ channel }: { channel: string }) {
	return (
		<>
			<FashionHero channel={channel} />
			<BestSellingBrands channel={channel} />
			<FashionPromoBanner channel={channel} />
			<CategoryShowcase channel={channel} />
			<Suspense fallback={<FashionFeaturedRowSkeleton />}>
				<FashionFeaturedRow channel={channel} />
			</Suspense>
			<ProcessShowcase />
			<Suspense fallback={null}>
				<FashionTrendingRow channel={channel} />
			</Suspense>
			<FashionSaleStrip channel={channel} />

			<Section tone="muted" width="content" spacing="md" aria-label="Why secondhand">
				<div className="grid gap-8 sm:grid-cols-3">
					<ValueProp
						title="Curated quality"
						body="We select pieces worth re-wearing — no endless scrolling."
					/>
					<ValueProp title="Better prices" body="Get great brands for less, without sacrificing style." />
					<ValueProp title="Lower impact" body="Shop secondhand to reduce waste and extend garment life." />
				</div>
			</Section>
		</>
	);
}

function ValueProp({ title, body }: { title: string; body: string }) {
	return (
		<div className="border-brand-orange-dark/40 border-l-2 pl-5">
			<p className="font-display text-sm font-medium italic text-foreground">{title}</p>
			<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
		</div>
	);
}
