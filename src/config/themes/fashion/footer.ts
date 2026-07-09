/** Fashion theme footer link columns (OrangeShine 3-column layout). */

export type FashionFooterLink = {
	name: string;
	href: string;
	external?: boolean;
};

export const fashionFooterCompanyLinks: readonly FashionFooterLink[] = [
	{ name: "About Us", href: "/pages/about" },
	{ name: "Blog", href: "/blog" },
	{ name: "Contact Us", href: "/pages/contact" },
	{ name: "Careers", href: "/pages/careers" },
] as const;

export const fashionFooterSupportLinks: readonly FashionFooterLink[] = [
	{ name: "Help Center", href: "/pages/help", external: false },
	{ name: "Shipping Information", href: "/pages/shipping" },
	{ name: "Return Policy", href: "/pages/returns" },
	{ name: "Privacy Policy", href: "/pages/privacy" },
	{ name: "Terms of Use", href: "/pages/terms" },
] as const;
