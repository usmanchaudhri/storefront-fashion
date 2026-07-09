"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/ui/components/ui/dropdown-menu";
import { channelHref } from "@/lib/channel-path";
import { cn } from "@/lib/utils";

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
		<DropdownMenu>
			<DropdownMenuTrigger
				className={cn(
					"fashion-nav-link inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-1.5",
					"text-xs font-medium transition-colors",
					"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
					"data-[state=open]:text-brand-orange-dark",
				)}
			>
				{label}
				<ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden />
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="start"
				sideOffset={6}
				className="max-h-[min(70vh,22rem)] w-52 overflow-y-auto p-1"
			>
				{items.map((item) => {
					const href = resolveNavHref(channel, item.href);
					const isExternal = !item.href.startsWith("/");

					return (
						<DropdownMenuItem key={`${item.href}-${item.name}`} asChild>
							<Link
								href={href}
								prefetch={false}
								{...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
								className={cn(
									"cursor-pointer text-sm",
									item.sectionStart && "mt-1 border-t border-border pt-1",
									item.isSectionLabel && "font-semibold text-foreground",
									item.indent && "pl-4 text-muted-foreground",
									item.variant === "sale" && "font-semibold text-brand-orange-dark",
								)}
							>
								{item.name}
							</Link>
						</DropdownMenuItem>
					);
				})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
