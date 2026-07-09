"use client";

import { useEffect, useActionState } from "react";
import type { ReactNode } from "react";
import { useCart, type AddedCartItem } from "@/ui/components/cart/cart-context";
import { FashionAddToCart } from "../pdp/fashion-add-to-cart";
import { FashionStickyBar } from "../pdp/fashion-sticky-bar";

export type FashionAddToCartState = {
	success: boolean;
	item?: AddedCartItem;
};

type Props = {
	action: (prevState: FashionAddToCartState | null, formData: FormData) => Promise<FashionAddToCartState>;
	price: string;
	compareAtPrice?: string | null;
	discountPercent?: number | null;
	disabled: boolean;
	disabledReason?: "no-selection" | "out-of-stock";
	secureCheckoutLabel: string;
	freeShippingTrustLabel?: string | null;
	productName: string;
	children: ReactNode;
};

export function FashionAddToCartForm({
	action,
	price,
	compareAtPrice,
	discountPercent,
	disabled,
	disabledReason,
	secureCheckoutLabel,
	freeShippingTrustLabel,
	productName,
	children,
}: Props) {
	const [state, formAction] = useActionState(action, null);
	const { notifyItemAdded } = useCart();

	useEffect(() => {
		if (state?.success && state.item) {
			notifyItemAdded(state.item);
		}
	}, [state, notifyItemAdded]);

	return (
		<form action={formAction} className="order-3 mt-2 space-y-5">
			{children}

			<FashionAddToCart
				price={price}
				compareAtPrice={compareAtPrice}
				discountPercent={discountPercent}
				disabled={disabled}
				disabledReason={disabledReason}
				secureCheckoutLabel={secureCheckoutLabel}
				freeShippingTrustLabel={freeShippingTrustLabel}
			/>

			<FashionStickyBar productName={productName} price={price} show={!disabled} />
		</form>
	);
}
