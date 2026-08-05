import { FashionSearchAutocomplete } from "./fashion-search-autocomplete";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
	className?: string;
	compact?: boolean;
};

/** Search with autocomplete suggestions for the fashion header. */
export function FashionSearchBar({ channel, className, compact = false }: Props) {
	return (
		<div
			className={cn(
				compact && "min-w-0 [&_form]:w-full [&_form]:max-w-none",
				!compact && "w-full max-w-xl",
				className,
			)}
		>
			<FashionSearchAutocomplete channel={channel} compact={compact} />
		</div>
	);
}
