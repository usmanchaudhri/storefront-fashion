"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const OPEN_DELAY_MS = 50;
const CLOSE_DELAY_MS = 120;

type FashionNavHoverMenuProps = {
	label: string;
	children: React.ReactNode;
	panelClassName?: string;
	align?: "start" | "center";
};

export function FashionNavHoverMenu({
	label,
	children,
	panelClassName,
	align = "start",
}: FashionNavHoverMenuProps) {
	const [open, setOpen] = React.useState(false);
	const rootRef = React.useRef<HTMLDivElement>(null);
	const openTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
	const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
	const canHoverRef = React.useRef(true);

	React.useEffect(() => {
		canHoverRef.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
	}, []);

	const clearTimers = React.useCallback(() => {
		if (openTimerRef.current) {
			clearTimeout(openTimerRef.current);
			openTimerRef.current = null;
		}
		if (closeTimerRef.current) {
			clearTimeout(closeTimerRef.current);
			closeTimerRef.current = null;
		}
	}, []);

	const scheduleOpen = React.useCallback(() => {
		clearTimers();
		openTimerRef.current = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
	}, [clearTimers]);

	const scheduleClose = React.useCallback(() => {
		clearTimers();
		closeTimerRef.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
	}, [clearTimers]);

	const handleMouseEnter = () => {
		if (canHoverRef.current) {
			scheduleOpen();
		}
	};

	const handleMouseLeave = () => {
		if (canHoverRef.current) {
			scheduleClose();
		}
	};

	const handleTriggerClick = () => {
		if (!canHoverRef.current) {
			setOpen((current) => !current);
		}
	};

	const close = React.useCallback(() => {
		clearTimers();
		setOpen(false);
	}, [clearTimers]);

	React.useEffect(() => clearTimers, [clearTimers]);

	React.useEffect(() => {
		if (!open || canHoverRef.current) {
			return;
		}

		const handlePointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) {
				close();
			}
		};

		document.addEventListener("pointerdown", handlePointerDown);
		return () => document.removeEventListener("pointerdown", handlePointerDown);
	}, [open, close]);

	return (
		<div ref={rootRef} className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
			<button
				type="button"
				className={cn(
					"fashion-nav-link inline-flex shrink-0 items-center gap-1 rounded-sm px-2.5 py-2",
					"transition-colors duration-100",
					"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
					open && "text-brand-orange-dark",
				)}
				aria-expanded={open}
				aria-haspopup="true"
				onClick={handleTriggerClick}
			>
				{label}
				<ChevronDown
					className={cn(
						"h-3 w-3 shrink-0 opacity-60 transition-transform duration-100",
						open && "rotate-180",
					)}
					aria-hidden
				/>
			</button>

			{/* Invisible bridge + panel stay mounted for instant open (opacity only). */}
			<div
				className={cn(
					"fashion-nav-hover-panel absolute top-full z-50 pt-1.5",
					align === "start" ? "left-0" : "left-1/2 -translate-x-1/2",
					open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
				)}
				aria-hidden={!open}
			>
				<div className={cn("fashion-nav-panel", panelClassName)}>{children}</div>
			</div>
		</div>
	);
}
