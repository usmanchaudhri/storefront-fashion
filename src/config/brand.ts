/**
 * Brand configuration — BidBox auction POC storefront.
 */

import { fashionBrandConfig, getFashionCopyrightText } from "@/config/themes/fashion/brand";

export const brandConfig = fashionBrandConfig;

export function formatPageTitle(title: string): string {
	return fashionBrandConfig.titleTemplate.replace("%s", title);
}

export function getCopyrightText(year: number): string {
	return getFashionCopyrightText(year);
}
