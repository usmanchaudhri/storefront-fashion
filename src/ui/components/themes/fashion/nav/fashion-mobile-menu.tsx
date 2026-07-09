"use client";

import { type ReactNode, useState, createContext, useContext } from "react";
import { Menu, Search } from "lucide-react";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
	SheetCloseButton,
} from "@/ui/components/ui/sheet";
import { FashionLogo } from "../fashion-logo";
import { FashionSearchBar } from "./fashion-search-bar";

const FashionMobileMenuContext = createContext<{ close: () => void } | null>(null);

export const useFashionMobileMenuClose = () => {
	const context = useContext(FashionMobileMenuContext);
	return context?.close ?? (() => {});
};

type Props = {
	children: ReactNode;
	channel: string;
};

export function FashionMobileMenu({ children, channel }: Props) {
	const [isOpen, setIsOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const close = () => setIsOpen(false);

	return (
		<>
			<Sheet open={isOpen} onOpenChange={setIsOpen}>
				<SheetTrigger asChild>
					<button
						type="button"
						className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-secondary"
						aria-label="Open menu"
					>
						<Menu className="h-5 w-5" aria-hidden />
					</button>
				</SheetTrigger>
				<SheetContent side="left" className="flex w-[min(100%,329px)] flex-col p-0">
					<SheetTitle className="sr-only">Navigation menu</SheetTitle>
					<SheetHeader className="justify-between border-b border-border px-4 py-4">
						<FashionLogo channel={channel} />
						<SheetCloseButton className="static" />
					</SheetHeader>
					<nav className="flex-1 overflow-y-auto">
						<FashionMobileMenuContext.Provider value={{ close }}>
							<ul
								className="flex flex-col p-4 [&>li]:border-b [&>li]:border-border [&>li]:py-3 last:[&>li]:border-0"
								onClick={(e) => {
									if ((e.target as HTMLElement).closest("a")) {
										close();
									}
								}}
							>
								{children}
							</ul>
						</FashionMobileMenuContext.Provider>
					</nav>
				</SheetContent>
			</Sheet>

			<button
				type="button"
				className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-secondary"
				aria-label="Open search"
				onClick={() => setSearchOpen((open) => !open)}
			>
				<Search className="h-5 w-5" aria-hidden />
			</button>

			{searchOpen ? (
				<div className="absolute inset-x-0 top-full border-b border-border bg-card px-4 py-3 shadow-sm">
					<FashionSearchBar channel={channel} />
				</div>
			) : null}
		</>
	);
}
