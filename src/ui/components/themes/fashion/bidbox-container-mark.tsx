import { cn } from "@/lib/utils";

type Props = {
	className?: string;
	/** Light tone for dark backgrounds (footer) */
	tone?: "brand" | "light";
};

/** Isometric shipping-container mark used beside the BidBox wordmark. */
export function BidBoxContainerMark({ className, tone = "brand" }: Props) {
	const light = tone === "light";
	const topFill = light ? "#ffffff" : "#2f9d54";
	const frontFill = light ? "#e6e6e6" : "#1a7a3a";
	const sideFill = light ? "#bdbdbd" : "#12592b";
	const ribStroke = light ? "rgba(15,20,25,0.18)" : "rgba(255,255,255,0.28)";
	const edgeStroke = light ? "rgba(15,20,25,0.25)" : "rgba(8,45,22,0.55)";

	return (
		<svg
			viewBox="0 0 44 38"
			className={cn("shrink-0", className)}
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			{/* top face */}
			<path
				d="M4 13.5 12.5 7h27L31 13.5H4Z"
				fill={topFill}
				stroke={edgeStroke}
				strokeWidth="0.9"
				strokeLinejoin="round"
			/>
			{/* right side face */}
			<path
				d="M31 13.5 39.5 7v18L31 31.5v-18Z"
				fill={sideFill}
				stroke={edgeStroke}
				strokeWidth="0.9"
				strokeLinejoin="round"
			/>
			{/* front face */}
			<path
				d="M4 13.5h27v18H4v-18Z"
				fill={frontFill}
				stroke={edgeStroke}
				strokeWidth="0.9"
				strokeLinejoin="round"
			/>
			{/* corrugation ribs — front */}
			<g stroke={ribStroke} strokeWidth="1.1" strokeLinecap="round">
				<path d="M9 16.5v12M14 16.5v12M19 16.5v12M24 16.5v12" />
			</g>
			{/* corrugation ribs — side */}
			<g stroke={ribStroke} strokeWidth="0.9" strokeLinecap="round">
				<path d="M33.5 14.6v15M36.5 11.9v15" />
			</g>
		</svg>
	);
}
