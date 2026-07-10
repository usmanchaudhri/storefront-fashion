/** Fashion PDP layout — ThredUp-style compact gallery + buy box above the fold. */

/** Shared frame for main image + loading fallback (see fashion.css). */
export const FASHION_PDP_GALLERY_FRAME_CLASS = "fashion-pdp-gallery-frame";

export const FASHION_PDP_LAYOUT = {
	main: "fashion-pdp container-content flex-1 py-3 sm:py-4 lg:py-5",
	grid: "grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(18rem,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,28rem)_minmax(20rem,1fr)] xl:gap-10",
	galleryColumn: "min-w-0 lg:sticky lg:top-[calc(var(--header-height)+1rem)] lg:self-start",
	infoColumn: "flex min-w-0 flex-col gap-2.5 sm:gap-3",
	belowGrid: "mt-10 border-t border-border pt-8 lg:mt-12 lg:pt-10",
} as const;

/** next/image `sizes` — compact gallery column (~26rem desktop). */
export const FASHION_PDP_GALLERY_IMAGE_SIZES = "(max-width: 1024px) min(100vw, 24rem), 26rem";

export const fashionSizeGuideHref = "/pages/size-guide";
