"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/ui/components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselDots,
	type CarouselApi,
} from "@/ui/components/ui/carousel";
import type { ImageCarouselImage } from "@/ui/components/ui/image-carousel";
import { GalleryZoomLayer } from "@/ui/components/pdp/gallery-zoom-layer";
import { useProductImageViewer } from "@/ui/components/pdp/use-product-image-viewer";
import { FASHION_PDP_GALLERY_FRAME_CLASS, FASHION_PDP_GALLERY_IMAGE_SIZES } from "./fashion-pdp-layout";

interface FashionProductGalleryProps {
	images: ImageCarouselImage[];
	productName: string;
}

/**
 * Compact PDP gallery (ThredUp-style) — square frame, object-contain, above-the-fold height.
 * Vertical thumbnails on desktop; swipe carousel on mobile. Tap main image for zoom.
 */
export function FashionProductGallery({ images, productName }: FashionProductGalleryProps) {
	const [api, setApi] = React.useState<CarouselApi>();
	const [selectedIndex, setSelectedIndex] = React.useState(0);

	const imagesKey = images.map((image) => image.url).join(",");
	const { viewerIndex, isViewerOpen, openViewer, onViewerOpenChange } = useProductImageViewer(imagesKey);

	React.useEffect(() => {
		setSelectedIndex(0);
		api?.scrollTo(0, true);
	}, [imagesKey, api]);

	React.useEffect(() => {
		if (!api) return;

		const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
		api.on("select", onSelect);
		onSelect();

		return () => {
			api.off("select", onSelect);
		};
	}, [api]);

	const scrollToImage = (index: number) => {
		api?.scrollTo(index);
	};

	if (!images.length) {
		return (
			<div className={cn(FASHION_PDP_GALLERY_FRAME_CLASS, "flex items-center justify-center")}>
				<span className="text-sm text-muted-foreground">No image available</span>
			</div>
		);
	}

	const hasMultiple = images.length > 1;

	return (
		<>
			<div className="flex flex-col gap-3 md:flex-row md:gap-4">
				{hasMultiple ? (
					<div className="scrollbar-hide hidden max-h-[min(calc(100svh-var(--chrome-offset)-var(--fashion-pdp-fold-reserve)),26rem)] shrink-0 flex-col gap-2 overflow-y-auto md:flex">
						{images.map((image, index) => (
							<button
								type="button"
								key={image.url}
								onClick={() => scrollToImage(index)}
								className={cn(
									"relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border bg-card transition-all",
									selectedIndex === index
										? "ring-brand-orange-dark/30 border-brand-orange-dark ring-1"
										: "border-border opacity-70 hover:opacity-100",
								)}
							>
								<Image
									src={image.thumbnailUrl || image.url}
									alt={`${productName} thumbnail ${index + 1}`}
									fill
									className="object-contain p-0.5"
									sizes="56px"
								/>
							</button>
						))}
					</div>
				) : null}

				<div className="relative min-w-0 flex-1">
					<Carousel setApi={setApi} opts={{ align: "start", loop: hasMultiple }} className="group w-full">
						<CarouselContent className="ml-0">
							{images.map((image, index) => (
								<CarouselItem key={image.url} className="basis-full pl-0">
									<button
										type="button"
										className={FASHION_PDP_GALLERY_FRAME_CLASS}
										onClick={() => openViewer(index)}
									>
										<Image
											src={image.url}
											alt={image.alt || `${productName} - view ${index + 1}`}
											fill
											className="object-contain p-2"
											sizes={FASHION_PDP_GALLERY_IMAGE_SIZES}
											priority={index === 0}
										/>
									</button>
								</CarouselItem>
							))}
						</CarouselContent>

						{hasMultiple ? (
							<>
								<Button
									type="button"
									variant="ghost"
									size="icon"
									className="bg-background/90 absolute left-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 border border-border opacity-0 shadow-sm transition-opacity group-hover:opacity-100 md:flex"
									onClick={() => api?.scrollPrev()}
									aria-label="Previous image"
								>
									<ChevronLeft className="h-4 w-4" />
								</Button>
								<Button
									type="button"
									variant="ghost"
									size="icon"
									className="bg-background/90 absolute right-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 border border-border opacity-0 shadow-sm transition-opacity group-hover:opacity-100 md:flex"
									onClick={() => api?.scrollNext()}
									aria-label="Next image"
								>
									<ChevronRight className="h-4 w-4" />
								</Button>
								<span className="bg-background/85 pointer-events-none absolute bottom-2 right-2 z-10 rounded-sm px-2 py-0.5 font-nav text-[0.65rem] uppercase tracking-wide text-muted-foreground backdrop-blur-sm">
									{selectedIndex + 1} / {images.length}
								</span>
							</>
						) : null}

						{hasMultiple ? <CarouselDots className="mt-3 md:hidden" /> : null}
					</Carousel>
				</div>
			</div>

			<GalleryZoomLayer
				images={images}
				productName={productName}
				viewerIndex={viewerIndex}
				isViewerOpen={isViewerOpen}
				onOpenChange={onViewerOpenChange}
			/>
		</>
	);
}

export function FashionProductGalleryFallback({
	src,
	alt,
	imageCount = 1,
}: {
	src: string;
	alt: string;
	imageCount?: number;
}) {
	return (
		<div className="flex flex-col gap-3 md:flex-row md:gap-3">
			{imageCount > 1 ? (
				<div className="hidden flex-col gap-2 md:flex">
					{Array.from({ length: Math.min(imageCount, 4) }).map((_, i) => (
						<div key={i} className="h-14 w-14 animate-pulse rounded-sm bg-secondary" />
					))}
				</div>
			) : null}
			<div className={cn(FASHION_PDP_GALLERY_FRAME_CLASS, "animate-pulse bg-secondary")}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={src} alt={alt} className="h-full w-full object-contain p-2 opacity-40" />
			</div>
		</div>
	);
}
