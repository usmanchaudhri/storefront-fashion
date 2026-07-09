"use client";

import { FashionCartAddedPopover } from "./cart/fashion-cart-added-popover";
import { FashionScrollToTop } from "./fashion-scroll-to-top";

type Props = {
	channel: string;
};

/** Global fashion UX: add-to-cart popover and scroll-to-top. */
export function FashionMicroInteractions({ channel }: Props) {
	return (
		<>
			<FashionCartAddedPopover channel={channel} />
			<FashionScrollToTop />
		</>
	);
}
