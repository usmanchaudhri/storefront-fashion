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
					"min-w-0 [&_form]:w-full [&_form]:max-w-none [&_input]:h-[1.875rem] [&_input]:py-1.5 [&_input]:pl-8 [&_input]:pr-2.5 [&_svg]:h-3 [&_svg]:w-3",
				!compact && "w-full max-w-xl",
				className,
			)}
		>
			<FashionSearchAutocomplete channel={channel} compact={compact} />
		</div>
	);
}
