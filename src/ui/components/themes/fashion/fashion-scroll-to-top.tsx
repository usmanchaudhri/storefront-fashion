"use client";

import { useSyncExternalStore, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 400;

function subscribe(callback: () => void) {
	window.addEventListener("scroll", callback, { passive: true });
	return () => window.removeEventListener("scroll", callback);
}

function getSnapshot() {
	return window.scrollY > SCROLL_THRESHOLD;
}

function getServerSnapshot() {
	return false;
}

export function FashionScrollToTop() {
	const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	const [isHovered, setIsHovered] = useState(false);

	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
			className={cn(
				"fixed bottom-20 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-card shadow-md transition-all md:bottom-6",
				"hover:border-brand-orange-dark hover:text-brand-orange-dark",
				visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
			)}
			aria-label={isHovered ? "Back to top" : "Scroll to top"}
		>
			<ArrowUp className="h-4 w-4" aria-hidden />
		</button>
	);
}
