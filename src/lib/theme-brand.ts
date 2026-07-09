import { brandConfig, getCopyrightText } from "@/config/brand";
import { fashionBrandConfig, getFashionCopyrightText } from "@/config/themes/fashion/brand";
import { getStorefrontTheme } from "@/lib/theme";

export function resolveBrandConfig() {
	if (getStorefrontTheme() === "fashion") {
		return fashionBrandConfig;
	}
	return brandConfig;
}

export function resolveCopyrightText(year: number): string {
	if (getStorefrontTheme() === "fashion") {
		return getFashionCopyrightText(year);
	}
	return getCopyrightText(year);
}
