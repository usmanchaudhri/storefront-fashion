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
			className="relative inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
			aria-label={itemCount > 0 ? `Cart, ${itemCount} items` : "Cart"}
		>
			<ShoppingCart className="h-[1.125rem] w-[1.125rem] stroke-[1.75]" aria-hidden />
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
