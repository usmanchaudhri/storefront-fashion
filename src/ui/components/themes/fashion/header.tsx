import { Suspense } from "react";
import { FashionAnnouncementBar } from "./announcement-bar";
import { FashionLogo } from "./fashion-logo";
import { FashionHeaderNav, CategoriesMenuSkeleton } from "./nav/fashion-header-nav";
import { FashionSearchBar } from "./nav/fashion-search-bar";
import { FashionAuthNav, AuthNavSkeleton } from "./nav/fashion-auth-nav";
import { FashionCartNavItem } from "./nav/fashion-cart-nav-item";

/**
 * Compact fashion header — single row:
 * logo | Categories, Brands, Suppliers, search | login, signup, cart
 */
export async function FashionHeader({ channel }: { channel: string }) {
	return (
		<header className="fashion-header border-border/60 bg-card/90 sticky top-0 z-40 border-b backdrop-blur-md">
			<FashionAnnouncementBar channel={channel} />

			<div className="container-content">
				<div
					className="flex items-center gap-2 py-2 min-[950px]:gap-3 min-[950px]:py-0"
					style={{ minHeight: "var(--header-main-height)" }}
				>
					<FashionLogo channel={channel} size="compact" />

					<div className="flex min-w-0 flex-1 items-center gap-2 min-[950px]:gap-3">
						<Suspense fallback={<CategoriesMenuSkeleton />}>
							<FashionHeaderNav channel={channel} />
						</Suspense>
						<FashionSearchBar channel={channel} compact className="w-40 sm:w-48 min-[950px]:w-56" />
					</div>

					<div className="flex shrink-0 items-center gap-1 sm:gap-1.5 min-[950px]:gap-2">
						<Suspense fallback={<AuthNavSkeleton />}>
							<FashionAuthNav channel={channel} />
						</Suspense>
						<Suspense fallback={<div className="h-9 w-9" />}>
							<FashionCartNavItem channel={channel} />
						</Suspense>
					</div>
				</div>
			</div>
		</header>
	);
}
