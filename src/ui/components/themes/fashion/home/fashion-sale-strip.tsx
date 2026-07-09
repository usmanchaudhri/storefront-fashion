import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionSaleStrip } from "@/config/themes/fashion/home-sections";

export function FashionSaleStrip({ channel }: { channel: string }) {
	const strip = fashionSaleStrip;

	return (
		<section className="relative overflow-hidden" aria-label="Sale collection">
			<div className="relative aspect-[21/7] min-h-[10rem] w-full sm:aspect-[21/6]">
				<Image src={strip.image} alt={strip.imageAlt} fill sizes="100vw" className="object-cover" />
				<div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

				<div className="container-content relative flex h-full items-center">
					<div className="max-w-md">
						<p className="font-nav text-xs font-medium uppercase tracking-[0.2em] text-amber-100/80">
							{strip.subtitle}
						</p>
						<h2 className="mt-2 font-display text-xl font-semibold italic text-white sm:text-2xl">
							{strip.title}
						</h2>
						<LinkWithChannel
							href={strip.href}
							channel={channel}
							prefetch={false}
							className="mt-5 inline-flex items-center gap-2 rounded-sm border border-amber-100/40 bg-amber-950/25 px-5 py-2.5 font-nav text-xs font-medium uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-amber-950/40"
						>
							Browse sale
							<ArrowRight className="h-4 w-4" aria-hidden />
						</LinkWithChannel>
					</div>
				</div>
			</div>
		</section>
	);
}
