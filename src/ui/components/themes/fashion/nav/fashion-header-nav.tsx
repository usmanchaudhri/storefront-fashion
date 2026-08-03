import Link from "next/link";
import { channelHref } from "@/lib/channel-path";

const links = [
	{ label: "Markets", path: "/#markets" },
	{ label: "How it works", path: "/#how-it-works" },
	{ label: "Escrow", path: "/#escrow" },
] as const;

export function FashionHeaderNav({ channel }: { channel: string }) {
	return (
		<nav className="flex shrink-0 items-center gap-0.5" aria-label="Main">
			{links.map((link) => (
				<Link
					key={link.label}
					href={channelHref(channel, link.path)}
					className="rounded-full px-3 py-1.5 text-[0.9375rem] font-medium text-[#2d2d2d] transition-colors hover:bg-[#f2f2f2] hover:text-[#0f1419]"
				>
					{link.label}
				</Link>
			))}
		</nav>
	);
}

export function CategoriesMenuSkeleton() {
	return (
		<div className="flex items-center gap-1">
			{Array.from({ length: 3 }).map((_, i) => (
				<span key={i} className="inline-block h-7 w-16 animate-pulse rounded-full bg-[#f2f2f2]" />
			))}
		</div>
	);
}
