/** BidBox theme brand configuration (clothing-container auctions). */

export const fashionBrandConfig = {
	siteName: "BidBox",
	copyrightHolder: "BidBox",
	organizationName: "BidBox",
	defaultBrand: "BidBox",
	tagline: "Clothing container auctions for Pakistan — bid, escrow, inspect, release.",
	description:
		"BidBox is a live auction board for graded clothing containers bound for Pakistan. Highest bid wins; funds stay in escrow until delivery and third-party inspection.",
	logoAriaLabel: "BidBox homepage",
	titleTemplate: "%s | BidBox",
	announcement: {
		enabled: true,
		message: "Live container markets — escrow held until Pakistan inspection clears.",
		href: "/#markets",
	},
	social: {
		facebook: "https://www.facebook.com/",
		twitter: "https://twitter.com/",
		instagram: "https://www.instagram.com/",
		pinterest: "https://www.pinterest.com/",
	},
	contact: {
		phone: "+92 (21) 000-0000",
		hours: "9:00 am – 6:00 pm (Mon – Sat)",
		addressLines: ["BidBox Markets", "Karachi, Pakistan"],
	},
} as const;

export function getFashionCopyrightText(year: number): string {
	return `Copyright ${year} ${fashionBrandConfig.copyrightHolder.toUpperCase()}. ALL RIGHTS RESERVED.`;
}
