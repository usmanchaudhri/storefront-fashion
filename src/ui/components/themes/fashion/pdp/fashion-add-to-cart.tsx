"use client";

import { useFormStatus } from "react-dom";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/ui/components/ui/button";
import { DiscountPercentLabel } from "@/ui/components/ui/sale-label";
import { cn } from "@/lib/utils";

interface FashionAddToCartProps {
	price: string;
	compareAtPrice?: string | null;
	discountPercent?: number | null;
	disabled?: boolean;
	disabledReason?: "no-selection" | "out-of-stock";
	secureCheckoutLabel: string;
	freeShippingTrustLabel?: string | null;
}

function FashionAddToCartButton({
	disabled,
	disabledReason,
}: {
	disabled?: boolean;
	disabledReason?: "no-selection" | "out-of-stock";
}) {
	const { pending } = useFormStatus();

	const getButtonText = () => {
		if (pending) return "Adding...";
		if (!disabled) return "Add to bag";
		if (disabledReason === "out-of-stock") return "Out of stock";
		return "Select options";
	};

	return (
		<Button
			type="submit"
			size="lg"
			disabled={disabled || pending}
			className={cn(
				"h-12 w-full rounded-sm font-nav text-xs font-medium uppercase tracking-[0.14em]",
				"bg-primary text-primary-foreground hover:opacity-90",
				"disabled:opacity-60",
				pending && "opacity-80",
			)}
		>
			<ShoppingBag className={cn("mr-2 h-4 w-4", pending && "scale-90")} aria-hidden />
			{getButtonText()}
		</Button>
	);
}

export function FashionAddToCart({
	price,
	compareAtPrice,
	discountPercent,
	disabled = false,
	disabledReason,
	secureCheckoutLabel,
	freeShippingTrustLabel,
}: FashionAddToCartProps) {
	return (
		<div className="space-y-4 border-t border-border pt-5">
			<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
				<span className="font-display text-xl font-semibold tabular-nums tracking-tight">{price}</span>
				{compareAtPrice ? (
					<>
						<span className="text-base tabular-nums text-muted-foreground line-through">
							{compareAtPrice}
						</span>
						{discountPercent ? <DiscountPercentLabel percent={discountPercent} /> : null}
					</>
				) : null}
			</div>

			<FashionAddToCartButton disabled={disabled} disabledReason={disabledReason} />

			<div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground">
				<span>{secureCheckoutLabel}</span>
				{freeShippingTrustLabel ? <span>{freeShippingTrustLabel}</span> : null}
			</div>
		</div>
	);
}
