import * as Checkout from "@/lib/checkout";
import { FashionCartButton } from "./fashion-cart-button";

export async function FashionCartNavItem({ channel }: { channel: string }) {
	const checkoutId = await Checkout.getIdFromCookies(channel);
	const checkout = checkoutId ? await Checkout.find(checkoutId) : null;

	const lineCount = checkout ? checkout.lines.reduce((result, line) => result + line.quantity, 0) : 0;

	return <FashionCartButton itemCount={lineCount} />;
}
