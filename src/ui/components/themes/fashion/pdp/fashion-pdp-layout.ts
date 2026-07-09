/** Fashion PDP layout — classic two-column with vintage container width. */

export const FASHION_PDP_LAYOUT = {
	main: "fashion-pdp container-content flex-1 py-4 sm:py-6 lg:py-8",
	grid: "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,26rem)] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1.1fr)_minmax(20rem,28rem)] xl:gap-12",
	galleryColumn: "min-w-0 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start",
	infoColumn: "flex min-w-0 flex-col gap-3",
	belowGrid: "mt-12 border-t border-border pt-10 lg:mt-14",
} as const;

export const fashionSizeGuideHref = "/pages/size-guide";
