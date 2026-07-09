import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Josefin_Sans, Libre_Baskerville, Playfair_Display } from "next/font/google";
import "./globals.css";
import { type ReactNode } from "react";
import { rootMetadata } from "@/lib/seo";
import { localeConfig } from "@/config/locale";
import { getStorefrontTheme } from "@/lib/theme";
import { SpeedInsights } from "@vercel/speed-insights/next";

const libreBaskerville = Libre_Baskerville({
	subsets: ["latin"],
	weight: ["400", "700"],
	variable: "--font-libre-baskerville",
	display: "swap",
});

const playfairDisplay = Playfair_Display({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-playfair",
	display: "swap",
});

const josefinSans = Josefin_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600"],
	variable: "--font-josefin",
	display: "swap",
});

/**
 * Root metadata for the entire site.
 * Configuration is in src/lib/seo/config.ts
 */
export const metadata = rootMetadata;

export default function RootLayout(props: { children: ReactNode }) {
	const { children } = props;
	const theme = getStorefrontTheme();
	const isFashion = theme === "fashion";

	const htmlClass = isFashion
		? `${libreBaskerville.variable} ${playfairDisplay.variable} ${josefinSans.variable} min-h-dvh`
		: `${GeistSans.variable} ${GeistMono.variable} min-h-dvh`;

	return (
		<html lang={localeConfig.htmlLang} data-theme={theme} className={htmlClass}>
			<body className="min-h-dvh font-sans">
				{children}
				<SpeedInsights />
			</body>
		</html>
	);
}
