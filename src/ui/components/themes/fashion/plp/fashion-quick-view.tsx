"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, X } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/ui/components/ui/dialog";
import { formatPrice } from "@/ui/components/plp/utils";
import type { FashionProductCardData } from "../home/fashion-product-card";

type Props = {
	product: FashionProductCardData;
	channel: string;
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function FashionQuickViewDialog({ product, channel, open, onOpenChange }: Props) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-md gap-0 overflow-hidden rounded-sm border-border p-0 sm:max-w-lg">
				<DialogHeader className="flex-row items-center justify-between border-b border-border px-4 py-3">
					<DialogTitle className="font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-muted-foreground">
						Quick view
					</DialogTitle>
					<button
						type="button"
						onClick={() => onOpenChange(false)}
						className="rounded-sm p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
						aria-label="Close quick view"
					>
						<X className="h-4 w-4" />
					</button>
				</DialogHeader>

				<div className="grid gap-0 sm:grid-cols-2">
					<div className="relative aspect-[3/4] bg-secondary">
						<Image
							src={product.image}
							alt={product.imageAlt}
							fill
							className="object-cover"
							sizes="(max-width: 640px) 100vw, 320px"
						/>
					</div>

					<div className="flex flex-col justify-center p-4 sm:p-5">
						{product.brand ? (
							<p className="font-nav text-[0.625rem] uppercase tracking-wide text-muted-foreground">
								{product.brand}
							</p>
						) : null}
						<p className="mt-1 font-display text-base font-medium italic leading-snug text-foreground">
							{product.name}
						</p>
						{product.condition ? (
							<p className="mt-2 font-nav text-[0.625rem] uppercase tracking-wide text-muted-foreground">
								{product.condition}
							</p>
						) : null}
						<p className="mt-3 text-sm font-semibold tabular-nums text-foreground">
							{formatPrice(product.price, product.currency)}
						</p>

						<LinkWithChannel
							href={product.href}
							channel={channel}
							prefetch={false}
							onClick={() => onOpenChange(false)}
							className="mt-5 inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2.5 font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
						>
							View full details
						</LinkWithChannel>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}

type QuickViewButtonProps = {
	product: FashionProductCardData;
	channel: string;
};

export function FashionQuickViewButton({ product, channel }: QuickViewButtonProps) {
	const [open, setOpen] = useState(false);

	return (
		<>
			<button
				type="button"
				onClick={(e) => {
					e.preventDefault();
					e.stopPropagation();
					setOpen(true);
				}}
				className="bg-background/90 absolute bottom-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-sm border border-border text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100"
				aria-label={`Quick view ${product.name}`}
			>
				<Eye className="h-3.5 w-3.5" aria-hidden />
			</button>
			<FashionQuickViewDialog product={product} channel={channel} open={open} onOpenChange={setOpen} />
		</>
	);
}
