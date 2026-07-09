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
				compact &&
					"shrink-0 [&_form]:w-full [&_form]:max-w-none [&_input]:h-9 [&_input]:py-2 [&_input]:pl-9 [&_input]:pr-3 [&_svg]:h-3.5 [&_svg]:w-3.5",
				!compact && "w-full max-w-xl",
				className,
			)}
		>
			<FashionSearchAutocomplete channel={channel} compact={compact} />
		</div>
	);
}
