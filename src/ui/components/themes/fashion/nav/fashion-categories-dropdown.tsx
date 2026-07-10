"use client";

import Link from "next/link";
import { channelHref } from "@/lib/channel-path";
import type { FashionNavCategoryColumn } from "@/config/themes/fashion/nav";
import { FashionNavHoverMenu } from "./fashion-nav-hover-menu";

type Props = {
	channel: string;
	columns: FashionNavCategoryColumn[];
};

export function FashionCategoriesDropdown({ channel, columns }: Props) {
	return (
		<FashionNavHoverMenu label="Categories" panelClassName="w-[min(calc(100vw-1.5rem),42rem)] p-4 sm:p-5">
			<div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 sm:gap-x-10">
				{columns.map((column) => (
					<div key={column.slug} className="min-w-0">
						<Link
							href={channelHref(channel, column.href)}
							prefetch={false}
							className="fashion-nav-panel-heading font-nav text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors duration-100 hover:text-brand-orange-dark"
						>
							{column.name}
						</Link>
						{column.children.length > 0 ? (
							<ul className="mt-2.5 space-y-1">
								{column.children.map((child) => (
									<li key={child.href}>
										<Link
											href={channelHref(channel, child.href)}
											prefetch={false}
											className="fashion-nav-panel-link block rounded-sm px-1 py-1 text-sm text-muted-foreground transition-colors duration-100 hover:text-brand-orange-dark"
										>
											{child.name}
										</Link>
									</li>
								))}
							</ul>
						) : null}
					</div>
				))}
			</div>
		</FashionNavHoverMenu>
	);
}
