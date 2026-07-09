import { getFashionNavItems } from "./get-fashion-nav-items";
import { FashionNavLink } from "./fashion-nav-link";

/** Vertical nav list for mobile drawer (legacy) or fallback. */
export async function FashionNavLinks({ channel }: { channel: string }) {
	const items = await getFashionNavItems(channel);

	return (
		<>
			{items.map((item) => (
				<FashionNavLink
					key={`${item.href}-${item.name}`}
					href={item.href}
					channel={channel}
					variant={item.variant}
				>
					{item.name}
				</FashionNavLink>
			))}
		</>
	);
}
