import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { fashionBrandConfig } from "@/config/themes/fashion/brand";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
	className?: string;
	variant?: "header" | "footer";
	size?: "default" | "compact";
};

/**
 * Text wordmark for fashion theme until a raster logo is added to /public.
 */
export function FashionLogo({ channel, className, variant = "header", size = "default" }: Props) {
	const isFooter = variant === "footer";
	const isCompact = size === "compact" && !isFooter;

	return (
		<LinkWithChannel
			href="/"
			channel={channel}
			prefetch={false}
			className={cn("inline-flex shrink-0 items-center", className)}
			aria-label={fashionBrandConfig.logoAriaLabel}
		>
			<span
				className={cn(
					"font-semibold tracking-tight",
					isFooter && "text-xl sm:text-2xl",
					isCompact && "text-lg sm:text-xl",
					!isFooter && !isCompact && "text-2xl sm:text-3xl",
				)}
			>
				<span className={isFooter ? "text-white" : "text-[#0f1419]"}>Bid</span>
				<span className={isFooter ? "text-white/80" : "text-[#1a7a3a]"}>Box</span>
			</span>
		</LinkWithChannel>
	);
}
