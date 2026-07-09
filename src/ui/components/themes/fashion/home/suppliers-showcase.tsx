import Image from "next/image";
import { MapPin } from "lucide-react";
import { supplierAnchorId } from "@/config/themes/fashion/nav-suppliers";
import { fashionSuppliers } from "@/config/themes/fashion/suppliers";

export function SuppliersShowcase() {
	return (
		<section
			id="suppliers"
			className="border-border/60 bg-muted/40 scroll-mt-24 border-t py-section-sm"
			aria-label="Our suppliers"
		>
			<div className="container-content">
				<div className="mb-6 max-w-2xl">
					<p className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
						Sourcing
					</p>
					<h2 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
						Where we find our pieces
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
						We partner with trusted wholesale suppliers and sorting warehouses to bring you quality pre-loved
						clothing — inspected, graded, and ready for a second life.
					</p>
				</div>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{fashionSuppliers.map((supplier) => (
						<SupplierCard key={supplier.name} id={supplierAnchorId(supplier.name)} {...supplier} />
					))}
				</div>
			</div>
		</section>
	);
}

function SupplierCard({
	id,
	name,
	location,
	description,
	image,
	imageAlt,
}: {
	id: string;
	name: string;
	location: string;
	description: string;
	image: string;
	imageAlt: string;
}) {
	return (
		<article id={id} className="group scroll-mt-24 overflow-hidden rounded-card border border-border bg-card">
			<div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
				<Image
					src={image}
					alt={imageAlt}
					fill
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
					className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
				/>
			</div>
			<div className="p-4">
				<h3 className="font-display text-sm font-semibold text-foreground">{name}</h3>
				<p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
					<MapPin className="h-3 w-3 shrink-0" aria-hidden />
					{location}
				</p>
				<p className="mt-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
			</div>
		</article>
	);
}
