import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionBrandConfig } from "@/config/themes/fashion/brand";
import { fashionHeroImage } from "@/config/themes/fashion/home-categories";

export function FashionHero({ channel }: { channel: string }) {
	return (
		<section
			className="fashion-hero relative w-full overflow-hidden bg-neutral-900"
			aria-label="Klothing Fashion hero"
		>
			<div className="relative aspect-[4/5] min-h-[28rem] w-full sm:aspect-[21/9] sm:min-h-[32rem]">
				<Image
					src={fashionHeroImage.src}
					alt={fashionHeroImage.alt}
					fill
					priority
					sizes="100vw"
					className="object-cover object-center"
				/>
				<div className="absolute inset-0 bg-gradient-to-r from-black/75 via-amber-950/30 to-transparent" />
				<div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

				<div className="container-content relative flex h-full items-end pb-10 pt-16 sm:items-center sm:pb-0">
					<div className="max-w-xl">
						<p className="font-nav text-[0.625rem] font-medium uppercase tracking-[0.16em] text-amber-100/80 sm:text-xs">
							Sustainable style
						</p>
						<h1 className="mt-2.5 font-display text-[clamp(1.5rem,1.2rem+2.5vw,2.25rem)] font-semibold italic leading-[1.1] tracking-tight text-white">
							Pre-loved clothes,
							<br />
							<span className="text-white/90">curated like new.</span>
						</h1>
						<p className="mt-3 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
							{fashionBrandConfig.tagline}
						</p>
						<div className="mt-8 flex flex-wrap items-center gap-3">
							<LinkWithChannel
								href="/products"
								channel={channel}
								prefetch={false}
								className="inline-flex items-center justify-center rounded-sm bg-[#f4efe6] px-5 py-2 text-xs font-medium tracking-wide text-[#3d3429] transition-opacity hover:opacity-90 sm:text-sm"
							>
								Shop all
								<ArrowRight className="ml-2 h-4 w-4" aria-hidden />
							</LinkWithChannel>
							<LinkWithChannel
								href="/collections/new-arrivals"
								channel={channel}
								prefetch={false}
								className="inline-flex items-center justify-center rounded-sm border border-amber-100/35 bg-amber-950/20 px-5 py-2 text-xs font-medium tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-amber-950/35 sm:text-sm"
							>
								Latest drops
							</LinkWithChannel>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
