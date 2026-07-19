"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { fashionBrandConfig } from "@/config/themes/fashion/brand";
import { channelHref } from "@/lib/channel-path";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
};

export function FashionAnnouncementBar({ channel }: Props) {
	const promo = fashionBrandConfig.announcement;
	const [dismissed, setDismissed] = useState(false);

	if (!promo.enabled || dismissed) {
		return null;
	}

	return (
		<div
			className="fashion-announcement-bar relative flex items-center justify-center px-12 py-2 text-center text-[0.6875rem] font-medium"
			style={{ minHeight: "var(--announcement-bar-height)" }}
		>
			<Link
				href={channelHref(channel, promo.href)}
				className="font-nav uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-brand-orange-dark"
			>
				{promo.message}
			</Link>
			<button
				type="button"
				onClick={() => setDismissed(true)}
				className={cn(
					"absolute right-3 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground opacity-70 transition-colors",
					"hover:bg-secondary hover:text-foreground hover:opacity-100",
				)}
				aria-label="Dismiss announcement"
			>
				<X className="h-4 w-4" aria-hidden />
			</button>
		</div>
	);
}
