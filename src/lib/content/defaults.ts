import { brandConfig } from "@/config/brand";
import { STOREFRONT_CONTENT_VERSION, type StorefrontContent } from "@/lib/content/types";

const heroBackgroundImage = process.env.NEXT_PUBLIC_HOME_HERO_IMAGE_URL?.trim() || null;
const heroBackgroundVideo = process.env.NEXT_PUBLIC_HOME_HERO_VIDEO_URL?.trim() || null;

/**
 * Code fallback for storefront marketing copy.
 */
export const defaultStorefrontContent = {
	version: STOREFRONT_CONTENT_VERSION,
	policies: {
		shipping: {
			freeShippingThreshold: 75,
		},
		returns: {
			windowDays: 30,
		},
	},
	surfaces: {
		homepage: {
			hero: {
				eyebrow: "New arrivals",
				heading: brandConfig.tagline,
				subheading: brandConfig.description,
				primaryCtaLabel: "Shop all",
				backgroundImage: heroBackgroundImage,
				backgroundVideo: heroBackgroundVideo,
			},
			featuredCollection: {
				heading: "Curated picks",
				intro: "Discover pre-loved pieces from our latest collection",
				collectionSlug: "featured-products",
				limit: 8,
			},
		},
		cart: {
			trust: {
				freeShippingPrefix: "Free delivery over",
				returnsLabel: "{returnsWindowDays}-day returns",
			},
		},
		checkout: {
			trust: {
				secureCheckout: "Secure checkout",
				stripeProcessor: "Payments processed by Stripe",
			},
		},
	},
} satisfies StorefrontContent;
