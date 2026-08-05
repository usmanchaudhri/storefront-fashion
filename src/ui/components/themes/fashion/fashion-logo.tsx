import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionBrandConfig } from "@/config/themes/fashion/brand";
import { BidBoxContainerMark } from "./bidbox-container-mark";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
	className?: string;
	variant?: "header" | "footer";
	size?: "default" | "compact";
};

/** Container mark + BidBox wordmark. */
export function FashionLogo({ channel, className, variant = "header", size = "default" }: Props) {
	const isFooter = variant === "footer";
	const isCompact = size === "compact" && !isFooter;

	return (
		<LinkWithChannel
			href="/"
			channel={channel}
			prefetch={false}
			className={cn("inline-flex shrink-0 items-center gap-2.5", className)}
			aria-label={fashionBrandConfig.logoAriaLabel}
		>
			<BidBoxContainerMark
				tone={isFooter ? "light" : "brand"}
				className={cn(
					isFooter && "h-8 w-8 sm:h-9 sm:w-9",
					isCompact && "h-7 w-7 sm:h-8 sm:w-8",
					!isFooter && !isCompact && "h-10 w-10 sm:h-12 sm:w-12",
				)}
			/>
			<span
				className={cn(
					"font-semibold tracking-tight",
					isFooter && "text-2xl sm:text-3xl",
					isCompact && "text-xl sm:text-2xl",
					!isFooter && !isCompact && "text-3xl sm:text-4xl",
				)}
			>
				<span className={isFooter ? "text-white" : "text-[#0f1419]"}>Bid</span>
				<span className={isFooter ? "text-white/80" : "text-[#1a7a3a]"}>Box</span>
			</span>
		</LinkWithChannel>
	);
}
