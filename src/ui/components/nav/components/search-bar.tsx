"use client";

import { type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "lucide-react";
import { channelHref } from "@/lib/channel-path";

export function SearchBar({ channel }: { channel: string }) {
	const router = useRouter();

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const search = formData.get("search");
		if (typeof search === "string" && search.trim().length > 0) {
			router.push(`${channelHref(channel, "/search")}?query=${encodeURIComponent(search.trim())}`);
		}
	}

	return (
		<form onSubmit={onSubmit} className="group relative w-full max-w-md">
			<label className="relative block">
				<span className="sr-only">Search for products</span>
				<span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
					<SearchIcon
						className="h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-foreground"
						aria-hidden
					/>
				</span>
				<input
					type="text"
					name="search"
					placeholder="Search for products..."
					autoComplete="off"
					required
					className="hover:bg-secondary/80 focus:outline-hidden h-10 w-full rounded-lg border border-transparent bg-secondary py-2 pl-11 pr-4 text-sm text-foreground transition-all placeholder:text-muted-foreground hover:border-border focus:border-ring focus:bg-background focus:ring-1 focus:ring-ring"
				/>
			</label>
		</form>
	);
}
