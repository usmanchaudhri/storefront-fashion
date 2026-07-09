import { revalidatePath } from "next/cache";
import Link from "next/link";

import { formatMoney, formatMoneyRange } from "@/lib/utils";
import { getDiscountInfo } from "@/lib/pricing";
import { getStorefrontContent } from "@/lib/content/server";
import { CheckoutAddLineDocument } from "@/gql/graphql";
import { executeAuthenticatedGraphQL } from "@/lib/graphql";
import * as Checkout from "@/lib/checkout";
import { resolveChannelCurrencyFromProduct } from "@/lib/channels/resolve-channel-currency";
import { channelHref } from "@/lib/channel-path";

import { VariantSelectionSection } from "@/ui/components/pdp/variant-selection";
import { Badge } from "@/ui/components/ui/badge";
import { SaleBadge } from "@/ui/components/ui/sale-label";
import { resolveSelectedVariantId, type Product } from "@/ui/components/pdp/gallery-utils";
import { FashionAddToCartForm, type FashionAddToCartState } from "./fashion-add-to-cart-form";

interface FashionVariantSectionDynamicProps {
	product: Product;
	channel: string;
	searchParams: Promise<{ variant?: string }>;
}

export async function FashionVariantSectionDynamic({
	product,
	channel,
	searchParams,
}: FashionVariantSectionDynamicProps) {
	const { variant: variantParam } = await searchParams;
	const [content] = await Promise.all([getStorefrontContent(channel)]);
	const currency = resolveChannelCurrencyFromProduct(product);
	const variants = product.variants || [];
	const selectedVariantID = resolveSelectedVariantId(product, variantParam);
	const selectedVariant = variants.find(({ id }) => id === selectedVariantID);

	const isAvailable = variants.some((variant) => variant.quantityAvailable);

	const isAddToCartDisabled = !selectedVariantID || !selectedVariant?.quantityAvailable;
	const disabledReason = !selectedVariantID
		? ("no-selection" as const)
		: !selectedVariant?.quantityAvailable
			? ("out-of-stock" as const)
			: undefined;

	const price = selectedVariant?.pricing?.price?.gross
		? selectedVariant.pricing.price.gross.amount === 0
			? "FREE"
			: formatMoney(selectedVariant.pricing.price.gross.amount, selectedVariant.pricing.price.gross.currency)
		: formatMoneyRange({
				start: product.pricing?.priceRange?.start?.gross,
				stop: product.pricing?.priceRange?.stop?.gross,
			}) || "";

	const currentPrice = selectedVariant?.pricing?.price?.gross?.amount;
	const undiscountedPrice = selectedVariant?.pricing?.priceUndiscounted?.gross?.amount;
	const { isOnSale, discountPercent } = getDiscountInfo(currentPrice, undiscountedPrice);

	const compareAtPrice =
		isOnSale && selectedVariant?.pricing?.priceUndiscounted?.gross
			? formatMoney(
					selectedVariant.pricing.priceUndiscounted.gross.amount,
					selectedVariant.pricing.priceUndiscounted.gross.currency,
				)
			: null;

	const freeShippingThreshold = content.policies.shipping.freeShippingThreshold;
	const freeShippingTrustLabel =
		freeShippingThreshold != null
			? `${content.surfaces.cart.trust.freeShippingPrefix} ${formatMoney(freeShippingThreshold, currency)}`
			: null;
	const secureCheckoutLabel = content.surfaces.checkout.trust.secureCheckout;

	async function addToCartAction(
		_prev: FashionAddToCartState | null,
		_formData: FormData,
	): Promise<FashionAddToCartState> {
		"use server";

		if (!selectedVariantID) {
			return { success: false };
		}

		try {
			const checkout = await Checkout.findOrCreate({
				checkoutId: await Checkout.getIdFromCookies(channel),
				channel: channel,
			});

			if (!checkout) {
				console.error("Add to cart: Failed to create checkout");
				return { success: false };
			}

			await Checkout.saveIdToCookie(channel, checkout.id);

			const addResult = await executeAuthenticatedGraphQL(CheckoutAddLineDocument, {
				variables: {
					id: checkout.id,
					productVariantId: decodeURIComponent(selectedVariantID),
					quantity: 1,
				},
				cache: "no-cache",
			});

			if (!addResult.ok) {
				console.error("Add to cart failed:", addResult.error.message);
				return { success: false };
			}

			revalidatePath("/cart");
			revalidatePath("/");

			const variantLabel =
				selectedVariant?.name && selectedVariant.name !== selectedVariantID
					? selectedVariant.name
					: undefined;

			return {
				success: true,
				item: {
					name: product.name,
					image: product.thumbnail?.url ?? null,
					price,
					variantLabel,
				},
			};
		} catch (error) {
			console.error("Add to cart failed:", error);
			return { success: false };
		}
	}

	const categoryHref = product.category ? channelHref(channel, `/categories/${product.category.slug}`) : null;

	return (
		<>
			<div className="order-1 space-y-2">
				{product.category && categoryHref ? (
					<Link
						href={categoryHref}
						className="font-nav text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-brand-orange-dark"
					>
						{product.category.name}
					</Link>
				) : null}
				<div className="flex flex-wrap items-center gap-2">
					{isOnSale ? <SaleBadge /> : null}
					{!isAvailable ? (
						<Badge variant="secondary" className="rounded-sm font-nav text-[0.65rem] uppercase tracking-wide">
							Out of stock
						</Badge>
					) : (
						<Badge
							variant="secondary"
							className="rounded-sm border-border bg-secondary font-nav text-[0.65rem] uppercase tracking-wide text-muted-foreground"
						>
							Pre-loved
						</Badge>
					)}
				</div>
			</div>

			<FashionAddToCartForm
				action={addToCartAction}
				price={price}
				compareAtPrice={compareAtPrice}
				discountPercent={discountPercent}
				disabled={isAddToCartDisabled}
				disabledReason={disabledReason}
				secureCheckoutLabel={secureCheckoutLabel}
				freeShippingTrustLabel={freeShippingTrustLabel}
				productName={product.name}
			>
				<div className="fashion-pdp-variants">
					<VariantSelectionSection
						variants={variants}
						selectedVariantId={selectedVariantID}
						productSlug={product.slug}
						channel={channel}
					/>
				</div>
			</FashionAddToCartForm>
		</>
	);
}

export function FashionVariantSectionSkeleton() {
	return (
		<>
			<div className="order-1 h-4 w-24 animate-pulse rounded bg-secondary" />
			<div className="order-3 mt-4 space-y-5">
				<div className="space-y-3">
					<div className="h-3 w-12 animate-pulse rounded bg-secondary" />
					<div className="flex gap-2">
						<div className="h-10 w-14 animate-pulse rounded-sm bg-secondary" />
						<div className="h-10 w-14 animate-pulse rounded-sm bg-secondary" />
					</div>
				</div>
				<div className="h-10 w-28 animate-pulse rounded bg-secondary" />
				<div className="h-12 w-full animate-pulse rounded-sm bg-secondary" />
			</div>
		</>
	);
}
