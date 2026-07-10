"use client";

import Link from "next/link";
import { channelHref } from "@/lib/channel-path";
import { cn } from "@/lib/utils";
import { FashionNavHoverMenu } from "./fashion-nav-hover-menu";

export type FashionNavDropdownItem = {
	name: string;
	href: string;
	variant?: "sale";
	indent?: boolean;
	isSectionLabel?: boolean;
	sectionStart?: boolean;
};

type Props = {
	channel: string;
	label: string;
	items: FashionNavDropdownItem[];
};

function resolveNavHref(channel: string, href: string): string {
	if (!href.startsWith("/")) {
		return href;
	}

	const hashIndex = href.indexOf("#");
	if (hashIndex !== -1) {
		const path = href.slice(0, hashIndex) || "/";
		const hash = href.slice(hashIndex);
		return `${channelHref(channel, path)}${hash}`;
	}

	const queryIndex = href.indexOf("?");
	if (queryIndex !== -1) {
		const path = href.slice(0, queryIndex);
		const query = href.slice(queryIndex + 1);
		return `${channelHref(channel, path)}?${query}`;
	}

	return channelHref(channel, href);
}

export function FashionNavDropdown({ channel, label, items }: Props) {
	return (
		<FashionNavHoverMenu label={label} panelClassName="min-w-[11rem] p-2">
			<ul className="space-y-0.5">
				{items.map((item) => {
					const href = resolveNavHref(channel, item.href);
					const isExternal = !item.href.startsWith("/");

					return (
						<li
							key={`${item.href}-${item.name}`}
							className={cn(item.sectionStart && "border-border/80 mt-1 border-t pt-1")}
						>
							<Link
								href={href}
								prefetch={false}
								{...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
								className={cn(
									"fashion-nav-panel-link block rounded-sm px-2.5 py-1.5 text-sm transition-colors duration-100",
									item.isSectionLabel && "font-semibold text-foreground",
									item.indent && "pl-4 text-muted-foreground",
									item.variant === "sale" && "font-semibold text-brand-orange-dark",
									!item.isSectionLabel && !item.variant && "text-foreground/90",
								)}
							>
								{item.name}
							</Link>
						</li>
					);
				})}
			</ul>
		</FashionNavHoverMenu>
	);
}
