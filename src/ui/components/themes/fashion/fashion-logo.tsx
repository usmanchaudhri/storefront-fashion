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
					"font-display font-semibold italic tracking-tight",
					isFooter && "text-lg sm:text-xl",
					isCompact && "text-[0.9375rem] sm:text-base",
					!isFooter && !isCompact && "text-base sm:text-lg",
				)}
			>
				<span className="text-brand-orange-dark">Klothing</span>
				<span className="text-foreground"> Fashion</span>
			</span>
		</LinkWithChannel>
	);
}
