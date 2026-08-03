import { Suspense } from "react";
import { FashionAnnouncementBar } from "./announcement-bar";
import { FashionLogo } from "./fashion-logo";
import { FashionHeaderNav, CategoriesMenuSkeleton } from "./nav/fashion-header-nav";
import { FashionSearchBar } from "./nav/fashion-search-bar";
import { FashionAuthNav, AuthNavSkeleton } from "./nav/fashion-auth-nav";

/**
 * BidBox header — nav left · centered BidBox wordmark · search + auth right
 */
export async function FashionHeader({ channel }: { channel: string }) {
	return (
		<header className="fashion-header bidbox-header sticky top-0 z-40 border-b border-[#eee] bg-white/95 backdrop-blur-md">
			<FashionAnnouncementBar channel={channel} />

			<div className="container-content">
				<div
					className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3"
					style={{ minHeight: "var(--header-main-height)" }}
				>
					{/* Left — markets nav */}
					<div className="hidden justify-self-start sm:block">
						<Suspense fallback={<CategoriesMenuSkeleton />}>
							<FashionHeaderNav channel={channel} />
						</Suspense>
					</div>
					<div className="sm:hidden" aria-hidden />

					{/* Center — BidBox logo */}
					<div className="justify-self-center">
						<FashionLogo channel={channel} size="default" />
					</div>

					{/* Right — search + auth */}
					<div className="fashion-header-actions flex items-center justify-end gap-2.5 sm:gap-3">
						<div className="hidden min-w-0 sm:block">
							<FashionSearchBar
								channel={channel}
								compact
								className="w-full max-w-[14rem] min-[950px]:max-w-[16rem]"
							/>
						</div>
						<Suspense fallback={<AuthNavSkeleton />}>
							<FashionAuthNav channel={channel} />
						</Suspense>
					</div>
				</div>
			</div>
		</header>
	);
}
