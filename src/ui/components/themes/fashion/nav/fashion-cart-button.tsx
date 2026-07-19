"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/ui/components/cart/cart-context";

interface FashionCartButtonProps {
	itemCount: number;
}

export function FashionCartButton({ itemCount }: FashionCartButtonProps) {
	const { openCart } = useCart();

	return (
		<button
			type="button"
			onClick={openCart}
			data-testid="CartNavItem"
			className="relative inline-flex h-[1.875rem] w-[1.875rem] items-center justify-center rounded-sm text-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--brand-orange)_8%,#fff)] hover:text-brand-orange-dark"
			aria-label={itemCount > 0 ? `Cart, ${itemCount} items` : "Cart"}
		>
			<ShoppingCart className="h-4 w-4 stroke-[1.5]" aria-hidden />
			{itemCount > 0 && (
				<span
					key={itemCount}
					className="absolute -right-0.5 -top-0.5 flex h-4 w-4 animate-cart-badge-pop items-center justify-center rounded-full bg-brand-orange-dark text-[10px] font-medium text-white"
				>
					{itemCount > 9 ? "9+" : itemCount}
				</span>
			)}
		</button>
	);
}
