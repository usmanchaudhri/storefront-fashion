"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { useEffect } from "react";
import { channelHref } from "@/lib/channel-path";
import { useCart } from "@/ui/components/cart/cart-context";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
};

const AUTO_DISMISS_MS = 6000;

/** OS-style “added to bag” confirmation popover (fashion theme). */
export function FashionCartAddedPopover({ channel }: Props) {
	const { addedItem, isAddedPopoverOpen, dismissAddedPopover, openCart } = useCart();

	useEffect(() => {
		if (!isAddedPopoverOpen) return;

		const timer = window.setTimeout(() => {
			dismissAddedPopover();
		}, AUTO_DISMISS_MS);

		return () => window.clearTimeout(timer);
	}, [isAddedPopoverOpen, dismissAddedPopover]);

	if (!isAddedPopoverOpen || !addedItem) {
		return null;
	}

	return (
		<div
			className="fashion-cart-added-popover pointer-events-none fixed inset-x-0 top-[var(--header-height)] z-50 flex justify-end px-3 sm:px-4"
			role="status"
			aria-live="polite"
		>
			<div
				className={cn(
					"pointer-events-auto w-full max-w-[20rem] border border-border bg-card shadow-lg",
					"duration-200 animate-in fade-in slide-in-from-top-2",
				)}
			>
				<div className="flex items-center justify-between border-b border-border px-3 py-2.5">
					<div className="flex items-center gap-2">
						<span className="flex h-5 w-5 items-center justify-center rounded-full bg-success text-success-foreground">
							<Check className="h-3 w-3" aria-hidden />
						</span>
						<p className="font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-foreground">
							Added to bag
						</p>
					</div>
					<button
						type="button"
						onClick={dismissAddedPopover}
						className="rounded-sm p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
						aria-label="Dismiss"
					>
						<X className="h-3.5 w-3.5" />
					</button>
				</div>

				<div className="flex gap-3 p-3">
					<div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-sm border border-border bg-secondary">
						{addedItem.image ? (
							<Image src={addedItem.image} alt={addedItem.name} fill className="object-cover" sizes="64px" />
						) : null}
					</div>
					<div className="min-w-0 flex-1">
						<p className="line-clamp-2 font-display text-xs font-medium leading-snug text-foreground">
							{addedItem.name}
						</p>
						{addedItem.variantLabel ? (
							<p className="mt-0.5 text-[0.6875rem] text-muted-foreground">{addedItem.variantLabel}</p>
						) : null}
						{addedItem.price ? (
							<p className="mt-1 text-xs font-semibold tabular-nums text-foreground">{addedItem.price}</p>
						) : null}
					</div>
				</div>

				<div className="grid grid-cols-2 gap-2 border-t border-border p-3">
					<button
						type="button"
						onClick={() => {
							dismissAddedPopover();
							openCart();
						}}
						className="rounded-sm bg-primary px-3 py-2 font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
					>
						View bag
					</button>
					<button
						type="button"
						onClick={dismissAddedPopover}
						className="rounded-sm border border-border bg-background px-3 py-2 font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-foreground transition-colors hover:bg-secondary"
					>
						Continue
					</button>
				</div>

				<div className="border-t border-border px-3 py-2 text-center">
					<Link
						href={channelHref(channel, "/cart")}
						onClick={dismissAddedPopover}
						className="font-nav text-[0.625rem] uppercase tracking-wide text-muted-foreground transition-colors hover:text-brand-orange-dark"
					>
						Go to cart page
					</Link>
				</div>
			</div>
		</div>
	);
}
