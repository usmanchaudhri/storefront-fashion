"use client";

import { useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { ShoppingBag } from "lucide-react";
import { throttle } from "lodash-es";
import { Button } from "@/ui/components/ui/button";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 480;

function subscribeToScroll(callback: () => void) {
	const handler = throttle(callback, 100);
	window.addEventListener("scroll", handler, { passive: true });
	return () => {
		handler.cancel();
		window.removeEventListener("scroll", handler);
	};
}

function getScrollSnapshot() {
	return window.scrollY > SCROLL_THRESHOLD;
}

function getServerScrollSnapshot() {
	return false;
}

interface FashionStickyBarProps {
	productName: string;
	price: string;
	show?: boolean;
}

function StickyAddButton() {
	const { pending } = useFormStatus();

	return (
		<Button
			type="submit"
			size="lg"
			disabled={pending}
			className="min-w-[7.5rem] shrink-0 rounded-sm font-nav text-xs uppercase tracking-wide transition-none disabled:opacity-100"
		>
			<ShoppingBag className="h-4 w-4" aria-hidden />
			{pending ? "Adding..." : "Add"}
		</Button>
	);
}

export function FashionStickyBar({ productName, price, show = false }: FashionStickyBarProps) {
	const scrolledPastThreshold = useSyncExternalStore(
		subscribeToScroll,
		getScrollSnapshot,
		getServerScrollSnapshot,
	);

	const isVisible = show && scrolledPastThreshold;

	return (
		<div
			className={cn(
				"bg-background/95 fixed bottom-0 left-0 right-0 z-50 border-t border-border backdrop-blur-sm transition-transform duration-300 md:hidden",
				isVisible ? "translate-y-0" : "translate-y-full",
			)}
		>
			<div className="container-content flex items-center justify-between gap-3 py-3">
				<div className="min-w-0 flex-1">
					<p className="truncate font-display text-sm font-medium">{productName}</p>
					<p className="text-xs tabular-nums text-muted-foreground">{price}</p>
				</div>
				<StickyAddButton />
			</div>
		</div>
	);
}
