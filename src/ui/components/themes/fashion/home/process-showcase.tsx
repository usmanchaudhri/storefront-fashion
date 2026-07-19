import Image from "next/image";
import { fashionProcessSteps } from "@/config/themes/fashion/process";

export function ProcessShowcase() {
	return (
		<section
			className="border-y border-border bg-background py-section-sm"
			aria-label="How we prepare every piece"
		>
			<div className="container-content">
				<div className="mb-10 max-w-2xl">
					<p className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
						Our process
					</p>
					<h2 className="mt-1 font-display text-xl font-semibold italic tracking-tight text-foreground sm:text-2xl lg:text-3xl">
						From auction floor to your door
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
						Every garment passes through a careful five-step journey — sourced responsibly, cleaned
						thoroughly, and shipped ready to wear.
					</p>
				</div>

				<ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
					{fashionProcessSteps.map((item) => (
						<li key={item.step} className="group">
							<div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border bg-card">
								<Image
									src={item.image}
									alt={item.imageAlt}
									fill
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
									className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
								<span className="absolute left-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange-dark font-nav text-[0.65rem] font-semibold text-white shadow-sm">
									{item.step}
								</span>
							</div>

							<h3 className="mt-3 font-display text-sm font-semibold text-foreground">{item.title}</h3>
							<p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
