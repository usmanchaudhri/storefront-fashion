"use client";

import clsx from "clsx";
import { type ReactElement } from "react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import useSelectedPathname from "@/hooks/use-selected-pathname";

export function FashionNavLink({
	href,
	channel,
	children,
	variant,
}: {
	href: string;
	channel: string;
	children: ReactElement | string;
	variant?: "sale";
}) {
	const pathname = useSelectedPathname();
	const isActive = pathname === href || pathname.startsWith(`${href}/`);

	return (
		<li className="inline-flex shrink-0">
			<LinkWithChannel
				href={href}
				channel={channel}
				prefetch={false}
				data-active={isActive ? "true" : "false"}
				className={clsx(
					"fashion-nav-link inline-flex items-center whitespace-nowrap px-3 py-2 transition-colors duration-200",
					"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
					variant === "sale" && "font-semibold text-brand-orange-dark",
				)}
			>
				{children}
			</LinkWithChannel>
		</li>
	);
}
