import { Suspense } from "react";
import { FashionAnnouncementBar } from "./announcement-bar";
import { FashionLogo } from "./fashion-logo";
import { FashionHeaderNav, CategoriesMenuSkeleton } from "./nav/fashion-header-nav";
import { FashionSearchBar } from "./nav/fashion-search-bar";
import { FashionAuthNav, AuthNavSkeleton } from "./nav/fashion-auth-nav";
import { FashionCartNavItem } from "./nav/fashion-cart-nav-item";

/**
 * Fashion header — vintage, uncrowded:
 * logo | nav | flexible search | auth + cart (never overlapping)
 */
export async function FashionHeader({ channel }: { channel: string }) {
	return (
		<header className="fashion-header sticky top-0 z-40 border-b border-border bg-white">
			<FashionAnnouncementBar channel={channel} />

			<div className="container-content">
				<div
					className="flex items-center gap-3 py-2.5 min-[950px]:gap-5"
					style={{ minHeight: "var(--header-main-height)" }}
				>
					{/* Brand */}
					<FashionLogo channel={channel} size="compact" className="shrink-0" />

					{/* Primary nav — fixed width, does not grow into auth */}
					<div className="hidden shrink-0 sm:block">
						<Suspense fallback={<CategoriesMenuSkeleton />}>
							<FashionHeaderNav channel={channel} />
						</Suspense>
					</div>

					{/* Search — grows/shrinks but never into auth */}
					<div className="min-w-0 flex-1">
						<FashionSearchBar
							channel={channel}
							compact
							className="mx-auto w-full max-w-[11rem] sm:max-w-[14rem] min-[950px]:ml-auto min-[950px]:mr-0 min-[950px]:max-w-[16rem]"
						/>
					</div>

					{/* Auth + cart — always on top of the layout stack */}
					<div className="fashion-header-actions flex shrink-0 items-center gap-2.5 sm:gap-3">
						<Suspense fallback={<AuthNavSkeleton />}>
							<FashionAuthNav channel={channel} />
						</Suspense>
						<Suspense fallback={<div className="h-8 w-8" />}>
							<FashionCartNavItem channel={channel} />
						</Suspense>
					</div>
				</div>
			</div>
		</header>
	);
}
