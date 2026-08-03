import { Inter } from "next/font/google";
import "./globals.css";
import { type ReactNode } from "react";
import { rootMetadata } from "@/lib/seo";
import { localeConfig } from "@/config/locale";
import { SpeedInsights } from "@vercel/speed-insights/next";

/** Polymarket primary typeface — Inter for all BidBox UI. */
const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-inter",
	display: "swap",
});

/**
 * Root metadata for the entire site.
 * Configuration is in src/lib/seo/config.ts
 */
export const metadata = rootMetadata;

export default function RootLayout(props: { children: ReactNode }) {
	const { children } = props;

	return (
		<html lang={localeConfig.htmlLang} data-theme="fashion" className={`${inter.variable} min-h-dvh`}>
			<body className="min-h-dvh font-sans antialiased">
				{children}
				<SpeedInsights />
			</body>
		</html>
	);
}
