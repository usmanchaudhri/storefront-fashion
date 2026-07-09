import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionHomePromo } from "@/config/themes/fashion/home-sections";

export function FashionPromoBanner({ channel }: { channel: string }) {
	const promo = fashionHomePromo;

	return (
		<section className="bg-secondary/50 border-y border-border" aria-label="Promotional offer">
			<div className="container-content">
				<div className="grid grid-cols-1 items-center gap-6 py-8 sm:grid-cols-2 sm:gap-8 sm:py-10">
					<div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border sm:aspect-[4/3]">
						<Image
							src={promo.image}
							alt={promo.imageAlt}
							fill
							sizes="(max-width: 640px) 100vw, 50vw"
							className="object-cover"
						/>
					</div>

					<div className="sm:py-2">
						<p className="font-nav text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
							{promo.eyebrow}
						</p>
						<h2 className="mt-2 font-display text-lg font-semibold italic leading-tight text-foreground sm:text-xl">
							{promo.title}
						</h2>
						<p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{promo.description}</p>
						<LinkWithChannel
							href={promo.href}
							channel={channel}
							prefetch={false}
							className="mt-5 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 font-nav text-xs font-medium uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
						>
							Shop the sale
							<ArrowRight className="h-4 w-4" aria-hidden />
						</LinkWithChannel>
					</div>
				</div>
			</div>
		</section>
	);
}
